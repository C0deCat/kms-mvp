// Local DC runtime: renders a canvas artboard (*.dc.html) from its source
// with React 18 and the components on window (Kms.*).
// Loaded by the server's support.js after React, ReactDOM, and the probe.
import {
  parseHtml, artboardParts, attr, resolveValue, kebabToCamel, isWholeHole,
} from './dc-core.js';

const dc = window.__dc;
const React = window.React;
const h = React.createElement;

class DCLogic {
  renderVals() { return {}; }
}
window.DCLogic = DCLogic;

// Attribute names that React expects in another form on HTML elements.
const HTML_PROPS = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', colspan: 'colSpan',
  rowspan: 'rowSpan', readonly: 'readOnly', maxlength: 'maxLength',
  minlength: 'minLength', autocomplete: 'autoComplete', autofocus: 'autoFocus',
  contenteditable: 'contentEditable', spellcheck: 'spellCheck',
  crossorigin: 'crossOrigin', srcset: 'srcSet', inputmode: 'inputMode',
  enterkeyhint: 'enterKeyHint', datetime: 'dateTime', accesskey: 'accessKey',
  novalidate: 'noValidate', formaction: 'formAction', usemap: 'useMap',
  cellpadding: 'cellPadding', cellspacing: 'cellSpacing', 'xlink:href': 'xlinkHref',
  'xml:space': 'xmlSpace',
};
const BOOLEAN_ATTRS = new Set([
  'disabled', 'checked', 'readonly', 'hidden', 'selected', 'multiple', 'required',
  'open', 'autofocus', 'novalidate', 'inert',
]);
const SVG_TAGS = new Set([
  'svg', 'path', 'g', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse',
  'text', 'tspan', 'defs', 'use', 'symbol', 'clippath', 'mask', 'pattern',
  'lineargradient', 'radialgradient', 'stop', 'title', 'desc', 'foreignobject',
]);
const SVG_CASE = {
  clippath: 'clipPath', lineargradient: 'linearGradient',
  radialgradient: 'radialGradient', foreignobject: 'foreignObject',
};
// Children of these never render whitespace text; React warns about it.
const NO_WHITESPACE = new Set([
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'ul', 'ol', 'select',
  'svg', 'g', 'defs',
]);

export function parseStyle(text) {
  const style = {};
  if (!text) return style;
  for (const decl of splitDeclarations(text)) {
    const idx = decl.indexOf(':');
    if (idx < 0) continue;
    const prop = decl.slice(0, idx).trim();
    const value = decl.slice(idx + 1).trim();
    if (!prop) continue;
    if (prop.startsWith('--')) style[prop] = value;
    else if (prop.startsWith('-ms-')) style[kebabToCamel(prop.slice(1))] = value;
    else if (prop.startsWith('-')) style[kebabToCamel(prop.slice(1)).replace(/^./, (c) => c.toUpperCase())] = value;
    else style[kebabToCamel(prop.toLowerCase())] = value;
  }
  return style;
}

function splitDeclarations(text) {
  const out = [];
  let depth = 0, quote = null, start = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ';' && depth === 0) { out.push(text.slice(start, i)); start = i + 1; }
  }
  out.push(text.slice(start));
  return out;
}

function resolveGlobal(path) {
  let cur = window;
  for (const part of path.split('.')) {
    if (cur == null) return undefined;
    cur = cur[part];
  }
  return cur;
}

// Error boundary around each imported component, so one failing component
// is reported by name instead of blanking the artboard.
class Boundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) {
    dc.error('component', `${this.props.name} (line ${this.props.line}) threw: ${error && error.message}`);
  }
  render() {
    if (this.state.failed) {
      return h('div', {
        style: { outline: '2px dashed #c62828', padding: 8, color: '#c62828', font: '12px monospace' },
      }, `${this.props.name} failed to render`);
    }
    return this.props.children;
  }
}

// Turns parsed nodes into React children and fills the inspector tree.
function convertChildren(nodes, scope, parent, inspect, ctx) {
  const out = [];
  const dropWhitespace = parent === 'x-import' || NO_WHITESPACE.has(parent) || parent === 'root';
  for (const node of nodes) {
    if (node.type === 'text') {
      if (dropWhitespace && !node.value.trim()) continue;
      const value = resolveValue(node.value, scope, (expr, err) => ctx.holeError(expr, err, node.line));
      if (value == null || value === false || value === true) continue;
      out.push(typeof value === 'object' && !React.isValidElement(value) ? JSON.stringify(value) : value);
      continue;
    }
    const converted = convertElement(node, scope, inspect, ctx);
    if (Array.isArray(converted)) out.push(...converted);
    else if (converted != null) out.push(converted);
  }
  return out;
}

function convertElement(node, scope, inspect, ctx) {
  const onError = (expr, err) => ctx.holeError(expr, err, node.line);

  if (node.tag === 'sc-for') {
    const listExpr = attr(node, 'list');
    const as = attr(node, 'as') || 'item';
    const list = resolveValue(listExpr, scope, onError);
    const entry = { kind: 'for', expr: listExpr, as, count: 0, line: node.line, children: [] };
    inspect.push(entry);
    if (list == null) return null;
    if (!Array.isArray(list)) {
      dc.error('template', `sc-for list ${listExpr} (line ${node.line}) is not an array`);
      return null;
    }
    entry.count = list.length;
    return list.map((item, index) => {
      const inner = { ...scope, [as]: item, [as + 'Index']: index };
      // Only the first iteration feeds the inspector, to keep it readable.
      const target = index === 0 ? entry.children : [];
      return h(React.Fragment, { key: index }, ...convertChildren(node.children, inner, 'sc-for', target, ctx));
    });
  }

  if (node.tag === 'sc-if') {
    const expr = attr(node, 'value');
    const value = resolveValue(expr, scope, onError);
    const entry = { kind: 'if', expr, value: !!value, line: node.line, children: [] };
    inspect.push(entry);
    if (!value) return null;
    return h(React.Fragment, null, ...convertChildren(node.children, scope, 'sc-if', entry.children, ctx));
  }

  if (node.tag === 'x-import') {
    const name = attr(node, 'component-from-global-scope');
    const Comp = name && resolveGlobal(name);
    const props = {};
    const shown = {};
    for (const [rawName, rawValue] of node.attrs) {
      if (rawName === 'component-from-global-scope') continue;
      let key = rawName === 'class' ? 'className' : kebabToCamel(rawName);
      let value = rawValue === null ? true : resolveValue(rawValue, scope, onError);
      if (key === 'style' && typeof value === 'string') value = parseStyle(value);
      props[key] = value;
      shown[key] = { value, bound: isWholeHole(rawValue) ? rawValue.trim() : undefined };
    }
    const entry = { kind: 'component', name, line: node.line, props: shown, children: [] };
    inspect.push(entry);
    if (typeof Comp !== 'function' && !(Comp && typeof Comp === 'object' && Comp.$$typeof)) {
      dc.error('component', `Unknown component ${name} (line ${node.line})`);
      return h('div', {
        style: { outline: '2px dashed #c62828', padding: 8, color: '#c62828', font: '12px monospace' },
      }, `Unknown component ${name}`);
    }
    const children = convertChildren(node.children, scope, 'x-import', entry.children, ctx);
    return h(Boundary, { name, line: node.line }, h(Comp, props, ...children));
  }

  if (node.tag === 'helmet' || node.tag === 'script') return null;

  // Plain element
  const isSvg = SVG_TAGS.has(node.tag) && (node.tag === 'svg' || ctx.inSvg);
  const type = SVG_CASE[node.tag] || node.tag;
  const props = {};
  for (const [rawName, rawValue] of node.attrs) {
    const lower = rawName.toLowerCase();
    let value = rawValue === null ? (BOOLEAN_ATTRS.has(lower) ? true : '') : resolveValue(rawValue, scope, onError);
    let key;
    if (/^on[a-z]/i.test(rawName)) {
      // Handlers must be bound functions, e.g. onSubmit="{{noop}}".
      if (typeof value === 'function') props['on' + rawName.slice(2, 3).toUpperCase() + rawName.slice(3)] = value;
      else dc.error('template', `Handler ${rawName} on <${node.tag}> (line ${node.line}) is not a bound function`);
      continue;
    }
    if (lower === 'style') { props.style = parseStyle(String(value ?? '')); continue; }
    if (lower.startsWith('aria-') || lower.startsWith('data-')) key = lower;
    else if (HTML_PROPS[lower]) key = HTML_PROPS[lower];
    else if (isSvg && rawName.includes('-')) key = kebabToCamel(rawName);
    else key = rawName;
    if (BOOLEAN_ATTRS.has(lower) && value === '') value = true;
    if (node.tag === 'input' || node.tag === 'textarea' || node.tag === 'select') {
      if (key === 'value') key = 'defaultValue';
      if (key === 'checked') key = 'defaultChecked';
    }
    props[key] = value;
  }
  if (node.tag === 'textarea' && node.children.length) {
    props.defaultValue = node.children.map((c) => c.value).join('');
    return h(type, props);
  }
  if (node.tag === 'style') {
    return h('style', { dangerouslySetInnerHTML: { __html: node.children.map((c) => c.value).join('') } });
  }
  const prevSvg = ctx.inSvg;
  ctx.inSvg = isSvg;
  const children = convertChildren(node.children, scope, node.tag, inspect, ctx);
  ctx.inSvg = prevSvg;
  return h(type, props, ...children);
}

function mountHelmet(helmet) {
  if (!helmet) return;
  for (const node of helmet.children) {
    if (node.type !== 'el') continue;
    const el = document.createElement(node.tag);
    for (const [k, v] of node.attrs) el.setAttribute(k, v ?? '');
    el.textContent = node.children.map((c) => c.value).join('');
    el.setAttribute('data-dc-helmet', '');
    document.head.appendChild(el);
  }
}

function runScript(text) {
  if (!text.trim()) return {};
  const factory = new Function('DCLogic', 'React',
    text + '\n;return typeof Component !== "undefined" ? Component : null;');
  const Component = factory(DCLogic, React);
  if (!Component) {
    dc.error('script', 'The x-dc script defines no Component class');
    return {};
  }
  const instance = new Component();
  const vals = typeof instance.renderVals === 'function' ? instance.renderVals() : {};
  return vals && typeof vals === 'object' ? vals : {};
}

async function main() {
  if (document.readyState === 'loading') {
    await new Promise((resolve) => document.addEventListener('DOMContentLoaded', resolve, { once: true }));
  }
  const res = await fetch(location.href, { cache: 'no-store' });
  const source = await res.text();
  const tree = parseHtml(source);
  const parts = artboardParts(tree);
  if (!parts.xdc) {
    dc.error('template', 'No <x-dc> root in this file');
    dc.markReady();
    return;
  }

  let vals = {};
  try {
    vals = runScript(parts.scriptText);
  } catch (err) {
    dc.error('script', `Script failed: ${err && err.message}`);
  }
  dc.vals = vals;
  dc.preview = parts.preview;

  mountHelmet(parts.helmet);

  const inspect = [];
  const ctx = {
    inSvg: false,
    holeError(expr, err, line) {
      dc.error('hole', `{{${expr}}} (line ${line ?? '?'}): ${err && err.message}`);
    },
  };
  const children = convertChildren(parts.body, { ...vals }, 'root', inspect, ctx);
  dc.tree = inspect;

  const mount = document.createElement('div');
  mount.id = 'dc-root';
  const live = document.querySelector('x-dc');
  if (live) live.replaceWith(mount);
  else document.body.appendChild(mount);
  document.documentElement.removeAttribute('data-dc-loading');

  ReactDOM.createRoot(mount).render(h(React.Fragment, null, ...children));
  dc.markReady();
}

main().catch((err) => {
  dc.error('runtime', `Runtime failed: ${err && err.stack || err}`);
  dc.markReady();
});
