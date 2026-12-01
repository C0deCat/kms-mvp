// Core of the local DC runtime: an HTML parser for the canvas artboard format
// and helpers for {{holes}}. Plain ES module with no DOM access, so the same
// code runs in the browser (served at /__dc/dc-core.js) and in Node (CLI, tests).
//
// The browser's own parser is not used for artboards because it rewrites
// <sc-for> inside <table> (foster parenting) and lowercases attribute names.

const VOID = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'source', 'track', 'wbr',
]);
const RAW_TEXT = new Set(['script', 'style', 'textarea', 'title']);

const NAMED_ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  laquo: '«', raquo: '»', mdash: '—', ndash: '–',
  hellip: '…', middot: '·', times: '×', copy: '©',
};

export function decodeEntities(text) {
  if (!text || text.indexOf('&') < 0) return text;
  return text.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z][a-z0-9]*);/gi, (m, body) => {
    if (body[0] === '#') {
      const code = body[1] === 'x' || body[1] === 'X'
        ? parseInt(body.slice(2), 16)
        : parseInt(body.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    const named = NAMED_ENTITIES[body.toLowerCase()];
    return named === undefined ? m : named;
  });
}

// Parses HTML into { type: 'root', children } with element nodes
// { type: 'el', tag, attrs: [[name, value|null]], children, line } and
// text nodes { type: 'text', value }. Attribute names keep their case;
// tag names are lowercased. Comments and doctype are dropped.
export function parseHtml(source) {
  const root = { type: 'root', children: [] };
  const stack = [root];
  let i = 0;
  const len = source.length;
  const top = () => stack[stack.length - 1];
  const lineAt = (pos) => {
    let n = 1;
    for (let k = 0; k < pos; k++) if (source.charCodeAt(k) === 10) n++;
    return n;
  };

  while (i < len) {
    const lt = source.indexOf('<', i);
    if (lt < 0) {
      pushText(top(), source.slice(i));
      break;
    }
    if (lt > i) pushText(top(), source.slice(i, lt));
    i = lt;

    if (source.startsWith('<!--', i)) {
      const end = source.indexOf('-->', i + 4);
      i = end < 0 ? len : end + 3;
      continue;
    }
    if (source[i + 1] === '!' || source[i + 1] === '?') {
      const end = source.indexOf('>', i);
      i = end < 0 ? len : end + 1;
      continue;
    }
    if (source[i + 1] === '/') {
      const end = source.indexOf('>', i);
      const name = source.slice(i + 2, end < 0 ? len : end).trim().toLowerCase();
      i = end < 0 ? len : end + 1;
      // Pop to the nearest matching open element; ignore stray closers.
      for (let k = stack.length - 1; k > 0; k--) {
        if (stack[k].tag === name) {
          stack.length = k;
          break;
        }
      }
      continue;
    }
    const nameMatch = /^<([a-zA-Z][a-zA-Z0-9:-]*)/.exec(source.slice(i, i + 80));
    if (!nameMatch) {
      pushText(top(), '<');
      i += 1;
      continue;
    }
    const tag = nameMatch[1].toLowerCase();
    const el = { type: 'el', tag, attrs: [], children: [], line: lineAt(i) };
    i += nameMatch[0].length;

    // Attributes
    let selfClosing = false;
    for (;;) {
      while (i < len && /\s/.test(source[i])) i++;
      if (i >= len) break;
      if (source[i] === '>') { i++; break; }
      if (source[i] === '/' && source[i + 1] === '>') { selfClosing = true; i += 2; break; }
      const an = /^[^\s"'>\/=]+/.exec(source.slice(i, i + 200));
      if (!an) { i++; continue; }
      const name = an[0];
      i += name.length;
      while (i < len && /\s/.test(source[i])) i++;
      let value = null;
      if (source[i] === '=') {
        i++;
        while (i < len && /\s/.test(source[i])) i++;
        const q = source[i];
        if (q === '"' || q === "'") {
          const end = source.indexOf(q, i + 1);
          value = source.slice(i + 1, end < 0 ? len : end);
          i = end < 0 ? len : end + 1;
        } else {
          const uv = /^[^\s>]*/.exec(source.slice(i))[0];
          value = uv;
          i += uv.length;
        }
        value = decodeEntities(value);
      }
      el.attrs.push([name, value]);
    }

    top().children.push(el);
    if (selfClosing || VOID.has(tag)) continue;

    if (RAW_TEXT.has(tag)) {
      const closeRe = new RegExp('</' + tag + '\\s*>', 'i');
      const rest = source.slice(i);
      const m = closeRe.exec(rest);
      const body = m ? rest.slice(0, m.index) : rest;
      if (body) el.children.push({ type: 'text', value: tag === 'title' || tag === 'textarea' ? decodeEntities(body) : body, raw: true });
      i += m ? m.index + m[0].length : rest.length;
      continue;
    }
    stack.push(el);
  }
  return root;
}

function pushText(parent, raw) {
  if (!raw) return;
  parent.children.push({ type: 'text', value: decodeEntities(raw) });
}

export function attr(node, name) {
  const lower = name.toLowerCase();
  for (const [k, v] of node.attrs) if (k.toLowerCase() === lower) return v;
  return undefined;
}

export function find(node, predicate) {
  if (predicate(node)) return node;
  for (const child of node.children || []) {
    const hit = find(child, predicate);
    if (hit) return hit;
  }
  return null;
}

export function findAll(node, predicate, out = []) {
  if (predicate(node)) out.push(node);
  for (const child of node.children || []) findAll(child, predicate, out);
  return out;
}

// ---- Holes -------------------------------------------------------------

const HOLE = /\{\{([\s\S]*?)\}\}/g;
const WHOLE_HOLE = /^\s*\{\{([\s\S]*?)\}\}\s*$/;

export function holeExpressions(text) {
  const out = [];
  if (!text) return out;
  for (const m of text.matchAll(HOLE)) out.push(m[1].trim());
  return out;
}

export function isWholeHole(text) {
  return typeof text === 'string' && WHOLE_HOLE.test(text) && holeExpressions(text).length === 1;
}

const compiled = new Map();

// Compiles an expression against a fixed list of scope names.
export function compileExpression(expr, names) {
  const key = names.join(',') + '|' + expr;
  let fn = compiled.get(key);
  if (!fn) {
    fn = new Function(...names, '"use strict"; return (' + expr + ');');
    compiled.set(key, fn);
  }
  return fn;
}

const IDENT = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

// Evaluates one expression in a scope object. Throws on syntax errors and
// unknown names, which the runtime reports as unresolved holes.
export function evaluate(expr, scope) {
  const names = Object.keys(scope).filter((n) => IDENT.test(n));
  return compileExpression(expr, names)(...names.map((n) => scope[n]));
}

// Resolves an attribute or text value: a whole hole returns the raw value,
// mixed text returns a string with each hole interpolated.
export function resolveValue(text, scope, onError) {
  if (text == null) return text;
  if (text.indexOf('{{') < 0) return text;
  const whole = WHOLE_HOLE.exec(text);
  if (whole && holeExpressions(text).length === 1) {
    return safeEval(whole[1].trim(), scope, onError);
  }
  return text.replace(HOLE, (_, expr) => {
    const v = safeEval(expr.trim(), scope, onError);
    return v == null ? '' : String(v);
  });
}

function safeEval(expr, scope, onError) {
  try {
    return evaluate(expr, scope);
  } catch (err) {
    if (onError) onError(expr, err);
    return undefined;
  }
}

// Checks that an expression is valid JavaScript without running it.
export function expressionSyntaxError(expr) {
  try {
    new Function('"use strict"; return (' + expr + ');');
    return null;
  } catch (err) {
    return err.message;
  }
}

// ---- Artboard structure -------------------------------------------------

// Splits a parsed artboard into the parts the runtime needs.
export function artboardParts(tree) {
  const xdc = find(tree, (n) => n.type === 'el' && n.tag === 'x-dc');
  const script = find(tree, (n) => n.type === 'el' && n.tag === 'script' && attr(n, 'type') === 'text/x-dc');
  let preview = null;
  const propsText = script && attr(script, 'data-props');
  if (propsText) {
    try { preview = JSON.parse(propsText).$preview || null; } catch { preview = null; }
  }
  const helmet = xdc && xdc.children.find((n) => n.type === 'el' && n.tag === 'helmet');
  const head = find(tree, (n) => n.type === 'el' && n.tag === 'head');
  const headScripts = head
    ? head.children.filter((n) => n.type === 'el' && n.tag === 'script').map((n) => attr(n, 'src')).filter(Boolean)
    : [];
  return {
    xdc,
    helmet,
    body: xdc ? xdc.children.filter((n) => n !== helmet) : [],
    scriptText: script ? script.children.map((c) => c.value).join('') : '',
    preview,
    headScripts,
  };
}

export function kebabToCamel(name) {
  return name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}
