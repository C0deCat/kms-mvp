/* @ds-bundle: {"format":4,"namespace":"Kms","components":[{"name":"Root"},{"name":"Icon"},{"name":"Button"},{"name":"SplitButton"},{"name":"Chip"},{"name":"RelationChip"},{"name":"Select"},{"name":"Avatar"},{"name":"Person"},{"name":"WorkspaceHeading"},{"name":"SearchField"},{"name":"Sidebar"},{"name":"SidebarFooter"},{"name":"NavGroup"},{"name":"NavItem"},{"name":"AccountMenu"},{"name":"HomeIntro"},{"name":"Widget"},{"name":"WidgetActionsMenu"},{"name":"CallNumberList"},{"name":"RecordCard"},{"name":"DataTable"},{"name":"PinnedLinks"},{"name":"PagePreview"},{"name":"EditBar"},{"name":"StatusLine"},{"name":"AddWidgetPanel"},{"name":"EmptyState"},{"name":"Skeleton"},{"name":"ConfirmDialog"},{"name":"SearchSummary"},{"name":"SearchFilters"},{"name":"SearchResult"},{"name":"SearchResults"},{"name":"Notice"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var Fragment = React.Fragment;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }

  // Stroke icons drawn on a 24px grid. Names are listed in components/Icon/README.md.
  var PATHS = {
    home: 'M4 11l8-7 8 7 M6 9.5V20h12V9.5',
    page: 'M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z M14 3v5h5 M8.5 13h7 M8.5 17h4.5',
    database: 'M4 5h16v14H4z M4 10h16 M10 10v9',
    board: 'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
    lock: 'M6 11h12v10H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
    folder: 'M3.5 7.5A1.5 1.5 0 0 1 5 6h4.5l2 2H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z',
    files: 'M8 3h7l4 4v11H8z M15 3v4h4 M5 7v14h11',
    pdf: 'M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z M14 3v5h5 M8.5 16.5v-4h1.5a1.2 1.2 0 0 1 0 2.4H8.5',
    plus: 'M12 5v14 M5 12h14',
    search: 'M5 11a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M15.5 15.5L20 20',
    chevronDown: 'M6 9l6 6 6-6',
    chevronUpDown: 'M8 10l4-4 4 4 M8 14l4 4 4-4',
    chevronRight: 'M9 6l6 6-6 6',
    settings: 'M4 7h9 M17 7h3 M15 5v4 M4 17h3 M11 17h9 M9 15v4',
    layout: 'M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z',
    grip: 'M9 6h.01 M15 6h.01 M9 12h.01 M15 12h.01 M9 18h.01 M15 18h.01',
    dots: 'M6 12h.01 M12 12h.01 M18 12h.01',
    close: 'M6 6l12 12 M18 6L6 18',
    arrowUp: 'M12 19V5 M6 11l6-6 6 6',
    arrowDown: 'M12 5v14 M6 13l6 6 6-6',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    undo: 'M9 7L4 12l5 5 M4 12h11a5 5 0 0 1 0 10h-2',
    user: 'M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4.5 20.5c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5',
    logout: 'M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h10',
    clock: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7.5V12l3 2',
    card: 'M4 5h16v14H4z M7.5 9h5 M7.5 12.5h9 M7.5 15.5h6',
    pin: 'M9 4h6 M10 4v6l-3 4h10l-3-4V4 M12 14v6',
    calendar: 'M4 6h16v14H4z M4 10h16 M8.5 3.5v4 M15.5 3.5v4',
    filter: 'M4 6h16 M7 12h10 M10 18h4',
    trash: 'M5 7h14 M10 7V4.5h4V7 M7 7l1 13h8l1-13',
    warning: 'M12 4l9 16H3z M12 10v4.5 M12 17.5h.01',
    relation: 'M7 17L17 7 M9 7h8v8',
    text: 'M5 6h14 M12 6v13',
    select: 'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M8.5 10.5l3.5 3.5 3.5-3.5',
    sidebarCollapse: 'M4 5h16v14H4z M9.5 5v14 M16 10l-2 2 2 2',
    sidebarExpand: 'M4 5h16v14H4z M9.5 5v14 M14 10l2 2-2 2',
    externalLink: 'M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
    comment: 'M4 5h16v11H9.5L5 20v-4H4z',
    audio: 'M4 12h1.5 M8 8.5v7 M12 5v14 M16 8v8 M20 11v2',
    refresh: 'M19.5 12a7.5 7.5 0 1 1-2.2-5.3 M19.5 4.5v4h-4',
    translate: 'M4 5.5h8 M8 3.5v2 M10.5 5.5c-.6 3.4-2.7 6.2-6 7.5 M6 8.5c1 2 2.6 3.6 4.5 4.5 M13 20.5l3.8-9 3.7 9 M14.4 17.3h4.9'
  };
  var DOT_ICONS = { grip: 2.6, dots: 2.6 };

  function Icon(props) {
    var size = props.size || 18;
    var d = PATHS[props.name] || PATHS.page;
    var label = props.label;
    return h('svg', {
      className: cx('kms-icon', props.className), width: size, height: size, viewBox: '0 0 24 24', fill: 'none',
      stroke: props.color || 'currentColor', strokeWidth: props.strokeWidth || DOT_ICONS[props.name] || 1.6,
      strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': label ? undefined : 'true', role: label ? 'img' : undefined, 'aria-label': label, style: props.style
    }, h('path', { d: d }));
  }

  function Root(props) {
    return h('div', { className: cx('kms-root', props.className), style: props.style }, props.children);
  }

  function Button(props) {
    var variant = props.variant || 'primary';
    var cls = cx('kms-btn', 'kms-btn--' + variant, props.tone === 'danger' && 'kms-btn--ghost-danger', props.size && 'kms-btn--' + props.size, props.className);
    var content = h(Fragment, null,
      props.icon ? h(Icon, { name: props.icon, size: variant === 'ghost' ? 18 : 16 }) : null,
      props.iconOnly ? null : props.children);
    var common = {
      className: cls, style: props.style, 'aria-label': props.ariaLabel || props['aria-label'],
      'aria-haspopup': props.hasPopup, 'aria-expanded': props.expanded === undefined ? undefined : String(props.expanded),
      'aria-controls': props.controls, tabIndex: props.tabIndex, onClick: props.onClick
    };
    if (props.href) return h('a', Object.assign({ href: props.href }, common), content);
    return h('button', Object.assign({ type: props.type || 'button', disabled: props.disabled }, common), content);
  }

  function SplitButton(props) {
    return h('div', { className: 'kms-split' },
      h(Button, { size: 'sm', onClick: props.onClick }, props.children || 'Новая'),
      h(Button, { size: 'sm', icon: 'chevronDown', iconOnly: true, hasPopup: 'menu', ariaLabel: props.menuLabel || 'Создать из шаблона' }));
  }

  function Chip(props) {
    return h('button', { type: 'button', className: cx('kms-chip', props.active && 'kms-chip--active'), 'aria-pressed': props.active === undefined ? undefined : String(!!props.active), onClick: props.onClick },
      props.icon ? h(Icon, { name: props.icon, size: 15 }) : null, props.children);
  }

  function RelationChip(props) {
    var inner = h(Fragment, null, h(Icon, { name: 'relation', size: 12, strokeWidth: 2 }), props.children);
    return props.href === null ? h('span', { className: 'kms-relation' }, inner) : h('a', { className: 'kms-relation', href: props.href || '#' }, inner);
  }

  function Select(props) {
    return h('span', { className: cx('kms-select', 'kms-select--' + (props.tone || 'neutral')) }, props.children);
  }

  function Avatar(props) {
    var size = props.size || 22;
    return h('span', { className: cx('kms-avatar', 'kms-avatar--' + (props.tone || 'navy')), 'aria-hidden': 'true', style: { width: size, height: size, fontSize: Math.round(size * 0.46) } }, props.initial);
  }

  function Person(props) {
    return h('span', { className: 'kms-person' }, h(Avatar, { initial: props.initial || (props.name || '?').charAt(0), size: props.size || 22 }), props.name);
  }

  function WorkspaceHeading(props) {
    var name = props.workspace || 'Пространство';
    return h('h1', { className: 'kms-heading' }, props.prefix || 'Поиск в пространстве',
      h('button', { type: 'button', className: 'kms-switcher', 'aria-haspopup': 'menu' },
        '«' + name + '»', h('span', { className: 'kms-vh' }, ' (сменить пространство)'), h(Icon, { name: 'chevronDown', size: 22, strokeWidth: 1.8 })));
  }

  function SearchField(props) {
    var id = React.useId ? React.useId() : 'kms-q';
    return h('form', { role: 'search', className: 'kms-search', onSubmit: function (e) { e.preventDefault(); } },
      h('label', { htmlFor: id, className: 'kms-vh' }, props.label || 'Поиск'),
      h('div', { className: 'kms-search__field' },
        h(Icon, { name: 'search', size: 20, strokeWidth: 1.7, className: 'kms-search__icon' }),
        h('input', { id: id, type: 'search', className: 'kms-search__input', placeholder: props.placeholder || 'Страницы, записи баз, файлы и фрагменты PDF', defaultValue: props.defaultValue }),
        props.shortcut === false ? null : h('kbd', { className: 'kms-kbd' }, props.shortcut || 'Ctrl K')),
      h(Button, { type: 'submit', size: 'lg' }, props.submitLabel || 'Найти'));
  }

  function Sidebar(props) {
    var st = React.useState(!!props.collapsed);
    var collapsed = st[0], setCollapsed = st[1];
    React.useEffect(function () { setCollapsed(!!props.collapsed); }, [props.collapsed]);
    var id = React.useId ? React.useId() : 'kms-sb';
    function toggle() { setCollapsed(!collapsed); if (props.onToggle) props.onToggle(!collapsed); }
    var toggleBtn = h('button', { type: 'button', className: 'kms-sidebar__iconbtn', onClick: toggle, 'aria-expanded': String(!collapsed), 'aria-controls': id,
      'aria-label': collapsed ? 'Развернуть боковую панель' : 'Свернуть боковую панель', title: collapsed ? 'Развернуть' : 'Свернуть' },
      h(Icon, { name: collapsed ? 'sidebarExpand' : 'sidebarCollapse' }));
    var create = h('button', { type: 'button', className: 'kms-sidebar__iconbtn kms-sidebar__create', 'aria-label': props.createLabel || 'Создать', title: props.createLabel || 'Создать' }, h(Icon, { name: 'plus' }));
    return h('nav', { className: cx('kms-sidebar', collapsed && 'kms-sidebar--collapsed', props.className), 'aria-label': props.label || 'Навигация по пространству', style: props.style },
      h('div', { className: 'kms-sidebar__brand' },
        h('span', { className: 'kms-sidebar__product' }, props.product || 'KMS'),
        h('span', { className: 'kms-sidebar__tools' }, create, toggleBtn)),
      h('div', { id: id, className: 'kms-sidebar__scroll' }, props.children),
      props.footer ? h('div', { className: 'kms-sidebar__footer kms-sidebar__footer--fixed' }, props.footer) : null);
  }

  function SidebarFooter(props) {
    return h('div', { className: 'kms-sidebar__footer' }, props.children);
  }

  function NavGroup(props) {
    return h('div', { className: 'kms-navgroup' }, h('span', { className: 'kms-navgroup__label' }, props.label), props.children);
  }

  function NavItem(props) {
    var account = props.variant === 'account';
    var inner = h(Fragment, null,
      account ? h(Avatar, { initial: props.initial || (props.label || '?').charAt(0), size: 28, tone: 'amber' }) : h(Icon, { name: props.icon || 'page', style: { opacity: 0.9 } }),
      h('span', { className: 'kms-navitem__label' }, props.label),
      props.count !== undefined ? h('span', { className: 'kms-navitem__count' }, props.count) : null,
      account ? h(Icon, { name: 'chevronUpDown', size: 16, strokeWidth: 1.8, color: 'var(--on-navy-muted)' }) : null);
    var style = undefined;
    var cls = cx('kms-navitem', account && 'kms-navitem--account', props.indent && 'kms-navitem--indent');
    if (props.as === 'button' || account) {
      return h('button', { type: 'button', className: cls, style: style, title: props.label, 'aria-label': props.ariaLabel || (account ? 'Меню аккаунта: ' + props.label : undefined),
        'aria-haspopup': account ? 'menu' : undefined, 'aria-expanded': account ? String(!!props.expanded) : undefined, onClick: props.onClick }, inner);
    }
    return h('a', { className: cls, href: props.href || '#', style: style, title: props.label, 'aria-current': props.current ? 'page' : undefined }, inner);
  }

  function AccountMenu(props) {
    var focused = props.focused === undefined ? 0 : props.focused;
    var items = [
      { title: 'Аккаунт', hint: 'Профиль, вход через Google, ключ AI API', icon: 'user' },
      { title: 'Настройки KMS', hint: 'Язык, тема, помощник распознавания на этом компьютере', icon: 'settings' }
    ];
    return h('div', { className: cx('kms-menu', props.docked && 'kms-menu--docked'), style: props.style },
      h('div', { className: 'kms-menu__head' }, h(Avatar, { initial: (props.name || '?').charAt(0), size: 36, tone: 'amber' }),
        h('span', { style: { display: 'flex', flexDirection: 'column', minWidth: 0 } },
          h('span', { style: { fontWeight: 600, fontSize: 15 } }, props.name),
          props.email ? h('span', { style: { fontSize: 13, color: 'var(--ink-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, props.email) : null)),
      h('div', { role: 'menu', 'aria-label': 'Аккаунт и KMS', style: { display: 'flex', flexDirection: 'column', gap: 2 } },
        items.map(function (it, i) {
          return h('button', { key: it.title, type: 'button', role: 'menuitem', className: 'kms-menuitem', 'data-focused': i === focused ? 'true' : undefined, tabIndex: i === focused ? 0 : -1 },
            h(Icon, { name: it.icon, size: 20, color: 'var(--navy)', strokeWidth: 1.5 }),
            h('span', null, h('span', { className: 'kms-menuitem__title' }, it.title), h('span', { className: 'kms-menuitem__hint' }, it.hint)));
        }),
        h('div', { role: 'separator', className: 'kms-menu__sep' }),
        h('button', { type: 'button', role: 'menuitem', className: 'kms-menuitem', tabIndex: -1, style: { alignItems: 'center' } },
          h(Icon, { name: 'logout', size: 20, color: 'var(--navy)', strokeWidth: 1.5 }), h('span', null, props.signOutLabel || 'Выйти'))));
  }

  function HomeIntro(props) {
    return h('div', { className: 'kms-homeintro' },
      h('p', null, props.children || 'Ваша главная: её видите только вы.'),
      h(Button, { variant: 'secondary', icon: 'layout', style: { minHeight: 36, padding: '0 14px' }, onClick: props.onCustomize }, props.customizeLabel || 'Настроить'));
  }

  function WidgetActionsMenu(props) {
    var full = props.width === 'full';
    function item(label, extra, lead) {
      return h('button', Object.assign({ type: 'button', className: 'kms-menuitem', tabIndex: -1 }, extra), lead || h('span', null), label);
    }
    var check = function (on) { return on ? h(Icon, { name: 'check', size: 16, strokeWidth: 2, color: 'var(--navy)' }) : h('span', null); };
    return h('div', { id: props.id, role: 'menu', 'aria-label': props.label, className: 'kms-menu kms-menu--compact', style: props.style },
      h('div', { role: 'group', 'aria-label': 'Ширина' },
        item('Половина ширины', { role: 'menuitemradio', 'aria-checked': String(!full), 'data-focused': !full && props.focusChecked ? 'true' : undefined }, check(!full)),
        item('Во всю ширину', { role: 'menuitemradio', 'aria-checked': String(full), 'data-focused': full && props.focusChecked ? 'true' : undefined }, check(full))),
      h('div', { role: 'separator', className: 'kms-menu__sep' }),
      item('Переместить выше', { role: 'menuitem', disabled: props.first }, h(Icon, { name: 'arrowUp', size: 16, color: 'var(--navy)', strokeWidth: 1.7 })),
      item('Переместить ниже', { role: 'menuitem', disabled: props.last }, h(Icon, { name: 'arrowDown', size: 16, color: 'var(--navy)', strokeWidth: 1.7 })),
      h('div', { role: 'separator', className: 'kms-menu__sep' }),
      item('Параметры виджета…', { role: 'menuitem' }, h(Icon, { name: 'settings', size: 16, color: 'var(--navy)' })));
  }

  // A subtitle is text, a node, or a list of parts ({text, href}) joined with a middle dot.
  function renderSubtitle(sub) {
    if (!Array.isArray(sub)) return sub;
    return sub.map(function (p, i) {
      var part = typeof p === 'string' ? p : (p.href ? h('a', { href: p.href }, p.text) : p.text);
      return h(Fragment, { key: i }, i ? ' · ' : null, part);
    });
  }

  function Widget(props) {
    var autoId = React.useId ? React.useId() : 'kms-w';
    var headingId = props.id || autoId;
    var menuId = headingId + '-menu';
    var width = props.width || 'half';
    var name = props.title || props.kind;
    var head = props.hideHeader ? null : h('div', { className: 'kms-widget__head' },
      h('div', { className: 'kms-widget__titles' },
        h('h3', { id: headingId, className: 'kms-widget__title' }, props.title || props.kind),
        props.subtitle ? h('span', { className: 'kms-widget__sub' }, renderSubtitle(props.subtitle)) : null),
      props.action ? h('span', { className: 'kms-widget__action' }, props.action)
        : props.actionLabel ? h('a', { className: 'kms-widget__action', href: props.actionHref || '#' }, props.actionLabel) : null);
    var body = h('div', Object.assign({ className: cx('kms-widget__body', props.toolsInHeader && 'kms-widget__body--tools'), style: props.bodyStyle }, props.editing ? { inert: 'true' } : null), head, props.children);
    var cls = cx('kms-widget', 'kms-widget--' + width, props.editing && 'kms-widget--editing', props.className);
    if (!props.editing) {
      return h('section', { className: cls, 'aria-labelledby': props.hideHeader ? undefined : headingId, style: props.style }, body);
    }
    var toolbar = h('div', { role: 'toolbar', 'aria-label': 'Виджет «' + name + '»', className: 'kms-toolbar' },
      h(Button, { variant: 'ghost', icon: 'grip', iconOnly: true, tabIndex: 0, ariaLabel: 'Перетащить виджет «' + name + '». Пробел — взять, стрелки — переместить', style: { cursor: 'grab' } }),
      h('span', { className: 'kms-toolbar__label' }, h('span', { className: 'kms-toolbar__kind' }, props.kind), ' · ', width === 'full' ? 'во всю ширину' : 'половина ширины'),
      h(Button, { variant: 'ghost', icon: 'dots', iconOnly: true, tabIndex: -1, hasPopup: 'menu', expanded: !!props.menuOpen, controls: props.menuOpen ? menuId : undefined, ariaLabel: 'Действия с виджетом «' + name + '»' }),
      h(Button, { variant: 'ghost', tone: 'danger', icon: 'close', iconOnly: true, tabIndex: -1, ariaLabel: 'Убрать виджет «' + name + '»' }));
    return h('li', { className: cls, style: props.style }, toolbar,
      props.menuOpen ? h('div', { className: 'kms-toolbar__menu' }, h(WidgetActionsMenu, { id: menuId, label: 'Действия с виджетом «' + name + '»', width: width, focusChecked: true, first: props.first, last: props.last })) : null,
      body);
  }

  function CallNumberList(props) {
    return h('ul', { className: 'kms-callnums' }, (props.items || []).map(function (it, i) {
      return h('li', { key: i }, h('a', { href: it.href || '#', className: 'kms-callnum-row' },
        h('span', { className: 'kms-callnum' }, it.callNumber),
        h('span', { className: 'kms-callnum-row__text' },
          h('span', { className: 'kms-callnum-row__title' }, it.title),
          h('span', { className: 'kms-callnum-row__meta' }, [it.kind, it.meta].filter(Boolean).join(' · ')))));
    }));
  }

  function RecordCard(props) {
    return h('div', { className: 'kms-record' },
      h('span', { className: 'kms-callnum kms-record__callnum' }, props.callNumber),
      h('div', { className: 'kms-record__main' },
        h('a', { href: props.href || '#', className: 'kms-record__title' }, props.title),
        h('dl', { className: 'kms-props' }, (props.properties || []).map(function (p, i) {
          var v = p.value;
          var small = function (c) { return c && c.kind === 'person' && !c.size ? Object.assign({ size: 20 }, c) : c; };
          var rendered = Array.isArray(v) ? v.map(function (c, j) { return h(Fragment, { key: j }, renderCell(small(c))); })
            : (v && typeof v === 'object' && v.kind) ? renderCell(small(v)) : v;
          return h(Fragment, { key: i }, h('dt', null, p.label), h('dd', null, rendered));
        }))));
  }

  function renderCell(c) {
    if (c === null || c === undefined || c.kind === 'empty') return h('span', { className: 'kms-table__muted' }, '—');
    if (typeof c === 'string') return c;
    switch (c.kind) {
      case 'title': return h('a', { href: c.href || '#', className: 'kms-table__title' }, h(Icon, { name: c.icon || 'user', size: 16, color: 'var(--navy)', strokeWidth: 1.5 }), c.text);
      case 'relation': return h(RelationChip, { href: c.href }, c.text);
      case 'select': return h(Select, { tone: c.tone }, c.text);
      case 'person': return h(Person, { name: c.text, initial: c.initial, size: c.size });
      case 'muted': return h('span', { className: 'kms-table__muted' }, c.text);
      default: return c.text;
    }
  }

  function DataTable(props) {
    var cols = props.columns || [];
    return h('div', { className: 'kms-tablewrap', style: props.flush === false ? { margin: 0 } : undefined },
      h('table', { className: 'kms-table', style: props.minWidth ? { minWidth: props.minWidth } : undefined },
        h('thead', null, h('tr', null, cols.map(function (c, i) {
          return h('th', { key: i, scope: 'col' }, h('span', null, c.icon ? h(Icon, { name: c.icon, size: 14 }) : null, c.label));
        }))),
        h('tbody', null, (props.rows || []).map(function (r, i) {
          return h('tr', { key: i }, r.map(function (c, j) { return h('td', { key: j }, renderCell(c)); }));
        })),
        props.footer === false ? null : h('tfoot', null, h('tr', null,
          h('td', null, h('button', { type: 'button', className: 'kms-table__new' }, h(Icon, { name: 'plus', size: 15, strokeWidth: 1.8 }), props.newLabel || 'Новая запись')),
          h('td', { colSpan: Math.max(1, cols.length - 1), className: 'kms-table__count' }, 'Количество ', h('b', null, String(props.count !== undefined ? props.count : (props.rows || []).length)))))));
  }

  function PinnedLinks(props) {
    return h(Fragment, null,
      h('ul', { className: 'kms-pins' }, (props.items || []).map(function (it, i) {
        return h('li', { key: i }, h('a', { href: it.href || '#', className: 'kms-pin' },
          h(Icon, { name: it.icon || 'page', color: 'var(--navy)', strokeWidth: 1.5 }),
          h('span', { className: 'kms-pin__text' }, h('span', { className: 'kms-pin__title' }, it.title), it.kind ? h('span', { className: 'kms-pin__kind' }, it.kind) : null)));
      })),
      props.hiddenCount ? h('p', { className: 'kms-note' }, h(Icon, { name: 'lock', color: 'var(--ink-muted)' }),
        props.hiddenCount === 1 ? 'Одна ссылка скрыта: у вас нет доступа.' : 'Скрыто ссылок: ' + props.hiddenCount + '. У вас нет доступа.') : null);
  }

  function PagePreview(props) {
    return h('article', { className: 'kms-preview' },
      props.heading ? h('h4', null, props.heading) : null,
      props.children,
      props.more ? h('p', { className: 'kms-preview__more' }, props.more) : null);
  }

  function EditBar(props) {
    return h('div', { className: 'kms-editbar' },
      h(Icon, { name: 'layout', color: 'var(--navy)' }),
      h('div', { className: 'kms-editbar__text' },
        h('h2', { id: props.id, className: 'kms-editbar__title' }, props.title || 'Настройка главной'),
        h('p', { className: 'kms-editbar__desc' }, props.description || 'Изменения сохраняются сразу и видны только вам.')),
      props.canSetDefault === false ? null : h(Button, { variant: 'secondary' }, 'Установить как главную по умолчанию'),
      h(Button, { variant: 'secondary', hasPopup: 'dialog', expanded: props.resetOpen ? true : undefined }, 'Вернуть главную по умолчанию'),
      h(Button, { style: { padding: '0 20px', fontWeight: 600 } }, props.doneLabel || 'Готово'));
  }

  function StatusLine(props) {
    return h('div', { role: 'status', className: 'kms-status' },
      h('span', null, props.children),
      props.undoLabel ? h(Button, { variant: 'text', icon: 'undo', onClick: props.onUndo }, props.undoLabel) : null);
  }

  var WIDGET_KINDS = [
    { name: 'Представление базы', desc: 'Таблица из базы со своим фильтром, сортировкой и числом строк.', icon: 'database' },
    { name: 'Первая запись', desc: 'Одна запись из представления: свойства и действия. Например, ближайшая сессия.', icon: 'card' },
    { name: 'Недавние материалы', desc: 'Все недавние, только ваши или выбранных типов.', icon: 'clock' },
    { name: 'Предпросмотр страницы', desc: 'Начало выбранной страницы со ссылкой на неё.', icon: 'page' },
    { name: 'Закреплённые ссылки', desc: 'Страницы, базы, доски и файлы, к которым нужен быстрый доступ.', icon: 'pin' }
  ];

  function AddWidgetPanel(props) {
    var id = React.useId ? React.useId() : 'kms-add';
    return h('section', { className: 'kms-addpanel', 'aria-labelledby': id },
      h('div', { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 } },
        h('div', { className: 'kms-widget__titles' },
          h('h3', { id: id, className: 'kms-widget__title' }, 'Добавить виджет'),
          h('span', { className: 'kms-widget__sub' }, 'Новый виджет встанет в конец главной. Название, источник и вид задаются в его параметрах.')),
        h(Button, { variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Скрыть список виджетов' })),
      h('ul', { className: 'kms-addpanel__list' }, (props.items || WIDGET_KINDS).map(function (k) {
        return h('li', { key: k.name }, h('button', { type: 'button', className: 'kms-addpanel__item' },
          h(Icon, { name: k.icon, size: 20, color: 'var(--navy)', strokeWidth: 1.5 }),
          h('span', { style: { display: 'flex', flexDirection: 'column', gap: 2 } }, h('span', { style: { fontSize: 15, fontWeight: 500 } }, k.name), h('span', { style: { fontSize: 13, color: 'var(--ink-muted)' } }, k.desc)),
          h(Icon, { name: 'plus', color: 'var(--navy)', strokeWidth: 1.7 })));
      })));
  }

  function EmptyState(props) {
    var tone = props.tone === 'error' ? 'var(--danger)' : 'var(--navy)';
    return h('div', { className: 'kms-state' },
      props.before || null,
      h('div', { className: 'kms-state__row' },
        h(Icon, { name: props.icon || (props.tone === 'error' ? 'warning' : 'clock'), size: 20, color: tone, style: { marginTop: 1 } }),
        h('div', null, h('p', { className: 'kms-state__title' }, props.title), props.description ? h('p', { className: 'kms-state__desc' }, props.description) : null)),
      props.children ? h('div', { className: 'kms-actions', style: { paddingTop: 8 } }, props.children) : null);
  }

  function Skeleton(props) {
    var lines = props.lines || 4;
    var widths = ['70%', '100%', '92%', '60%', '84%', '76%'];
    var bars = [h('span', { key: 'h' })];
    for (var i = 0; i < lines; i++) bars.push(h('span', { key: i, style: { width: widths[i % widths.length] } }));
    return h('div', { className: 'kms-skeleton', 'aria-busy': 'true' },
      h('p', { className: 'kms-vh' }, props.label || 'Загрузка'),
      h('div', { 'aria-hidden': 'true', style: { display: 'flex', flexDirection: 'column', gap: 8 } }, bars));
  }

  function ConfirmDialog(props) {
    var id = React.useId ? React.useId() : 'kms-dlg';
    if (props.open === false) return null;
    return h('div', { className: cx('kms-scrim', props.placement === 'top' && 'kms-scrim--top'), style: props.contained ? { position: 'absolute' } : undefined },
      h('div', { role: 'dialog', 'aria-modal': props.modal === false ? undefined : 'true', 'aria-labelledby': id + '-t', 'aria-describedby': id + '-d', className: 'kms-dialog' },
        h('h2', { id: id + '-t', className: 'kms-dialog__title' }, props.title),
        h('p', { id: id + '-d', className: 'kms-dialog__desc' }, props.description),
        h('div', { className: 'kms-dialog__actions' },
          h(Button, { variant: 'secondary', style: { outline: '2px solid var(--focus)', outlineOffset: 2 } }, props.cancelLabel || 'Отмена'),
          h(Button, { variant: props.tone === 'danger' ? 'danger' : 'primary' }, props.confirmLabel || 'Подтвердить'))));
  }

  // Search. Text parts are strings or { mark: 'text' } for the fragment that matched.
  function renderMarked(parts) {
    if (!Array.isArray(parts)) return parts;
    return parts.map(function (p, i) {
      if (typeof p === 'string') return h(Fragment, { key: i }, p);
      if (p.mark) return h('mark', { key: i, className: 'kms-mark' }, p.mark);
      return h(Fragment, { key: i }, p.text);
    });
  }

  // A small Markdown subset for reference entry text: paragraphs, "- " lists, **bold**, *italic*.
  function renderInline(text) {
    var out = [], re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g, last = 0, m, k = 0;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(text.slice(last, m.index));
      var t = m[0];
      out.push(t.charAt(1) === '*' ? h('strong', { key: k++ }, t.slice(2, -2)) : h('em', { key: k++ }, t.slice(1, -1)));
      last = m.index + t.length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  function renderMarkdown(md) {
    return String(md || '').split(/\n\s*\n/).map(function (block, i) {
      var lines = block.split('\n');
      if (lines.every(function (l) { return /^\s*- /.test(l); })) {
        return h('ul', { key: i }, lines.map(function (l, j) { return h('li', { key: j }, renderInline(l.replace(/^\s*- /, ''))); }));
      }
      return h('p', { key: i }, renderInline(block.replace(/\n/g, ' ')));
    });
  }

  var MATCH_NOTES = {
    semantic: 'Совпадение по смыслу',
    crossLanguage: 'Найдено в тексте на другом языке'
  };

  function SearchResult(props) {
    var id = React.useId ? React.useId() : 'kms-r';
    var external = !!props.service;
    var exp = React.useState(!!props.expanded);
    var expanded = exp[0], setExpanded = exp[1];
    var badge = external
      ? h('span', { className: 'kms-badge kms-badge--service' }, h(Icon, { name: 'externalLink', size: 13, strokeWidth: 1.8 }), 'Справочник ', props.service)
      : h('span', { className: 'kms-badge' }, h(Icon, { name: props.icon || 'page', size: 13, strokeWidth: 1.8 }), props.type);
    var matchNote = props.match && props.match !== 'exact'
      ? h('p', { className: 'kms-result__match' },
          h(Icon, { name: props.match === 'crossLanguage' ? 'translate' : 'search', size: 14, strokeWidth: 1.7 }),
          props.matchNote || MATCH_NOTES[props.match])
      : null;
    var replaces = props.replaces ? h('p', { className: 'kms-result__replaces' },
      h('span', { className: 'kms-select kms-select--info' }, 'Заменяет'),
      h('span', null, props.replaces.text),
      h('a', { href: props.replaces.href || '#' }, props.replaces.openLabel || 'Открыть оригинал')) : null;
    var replacedBy = props.replacedBy ? h('p', { className: 'kms-result__replaced' },
      h(Icon, { name: 'warning', size: 15, strokeWidth: 1.7 }),
      h('span', null, 'В этом пространстве заменено правилом ', h('a', { href: props.replacedBy.href || '#' }, '«' + props.replacedBy.text + '»'))) : null;
    var comments = (props.comments || []).length ? h('ul', { className: 'kms-result__comments', 'aria-label': 'Комментарии к фрагменту' },
      props.comments.map(function (c, i) {
        return h('li', { key: i, className: 'kms-comment' },
          h(Avatar, { initial: (c.author || '?').charAt(0), size: 20 }),
          h('div', { className: 'kms-comment__body' },
            h('span', { className: 'kms-comment__meta' }, h('b', null, c.author), ' · ',
              c.visibility === 'private' ? h(Fragment, null, h(Icon, { name: 'lock', size: 12, strokeWidth: 1.8 }), ' видно только вам') : 'для группы'),
            h('span', null, renderMarked(c.text))));
      })) : null;
    var refs = (props.references || []).length ? h('p', { className: 'kms-result__refs' },
      h('span', { className: 'kms-result__label' }, 'Ссылаются на фрагмент'),
      props.references.map(function (r, i) { return h(RelationChip, { key: i, href: r.href }, r.text); })) : null;
    var text = external && props.text ? h('div', { className: cx('kms-result__text', !expanded && 'kms-result__text--clamped'), id: id + '-text', lang: props.textLang || props.lang },
      renderMarkdown(props.text)) : null;
    var actions = h('div', { className: 'kms-result__actions' },
      external
        ? h(Button, { variant: 'secondary', size: 'sm', icon: 'externalLink', href: props.href || '#' }, props.openLabel || 'Открыть в ' + props.service)
        : h(Button, { variant: 'secondary', size: 'sm', href: props.href || '#' }, props.openLabel || 'Открыть в источнике'),
      text ? h(Button, { variant: 'text', expanded: expanded, controls: id + '-text', onClick: function () { setExpanded(!expanded); } }, expanded ? 'Свернуть текст' : 'Показать полностью') : null,
      props.extraAction || null);
    return h('article', { className: cx('kms-result', props.replaces && 'kms-result--rule', external && 'kms-result--external'), 'aria-labelledby': id },
      h('span', { className: 'kms-callnum kms-result__callnum' }, props.callNumber),
      h('div', { className: 'kms-result__main' },
        h('div', { className: 'kms-result__meta' }, badge,
          props.source ? h('span', { className: 'kms-result__source' }, renderSubtitle(props.source)) : null),
        h('h3', { id: id, className: 'kms-result__title', lang: props.titleLang || props.lang }, h('a', { href: props.href || '#' }, props.title)),
        replaces, replacedBy,
        props.excerpt ? h('p', { className: 'kms-result__excerpt', lang: props.lang }, renderMarked(props.excerpt)) : null,
        matchNote, text, comments, refs, actions));
  }

  function SearchResults(props) {
    return h('ol', { className: 'kms-results', 'aria-label': props.label || 'Результаты поиска' },
      (props.items || []).map(function (it, i) { return h('li', { key: i }, h(SearchResult, it)); }));
  }

  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }

  function SearchSummary(props) {
    var n = props.count || 0;
    var shown = props.shown !== undefined && props.shown !== n
      ? 'Показано ' + props.shown + ' из ' + n
      : n + ' ' + plural(n, 'результат', 'результата', 'результатов');
    // Only the count is a live region; the sort control stays outside it and is hidden when nothing is shown.
    var visible = props.shown !== undefined ? props.shown : n;
    return h('div', { className: 'kms-summary' },
      h('h2', { className: 'kms-summary__title' }, h('span', { role: 'status' }, shown, ' по запросу ', h('q', null, props.query))),
      visible > 0 ? h('button', { type: 'button', className: 'kms-chip', 'aria-haspopup': 'listbox' },
        props.sortLabel || 'Сначала самые подходящие', h(Icon, { name: 'chevronDown', size: 15 })) : null);
  }

  function SearchFilters(props) {
    var items = props.items || [];
    var anyActive = items.some(function (f) { return f.active && !f.all; });
    return h('div', { className: 'kms-filters', role: 'group', 'aria-label': props.label || 'Фильтр по типу' },
      items.map(function (f, i) {
        return h('button', { key: i, type: 'button', className: cx('kms-chip', f.active && 'kms-chip--active'), 'aria-pressed': String(!!f.active), disabled: f.count === 0 && !f.active },
          f.icon ? h(Icon, { name: f.icon, size: 15 }) : null, f.label,
          f.count !== undefined ? h('span', { className: 'kms-chip__count' }, String(f.count)) : null);
      }),
      props.tags === false ? null : h('button', { type: 'button', className: 'kms-chip', 'aria-haspopup': 'listbox' }, 'Метки', h(Icon, { name: 'chevronDown', size: 15 })),
      anyActive ? h(Button, { variant: 'text', icon: 'close' }, props.clearLabel || 'Сбросить фильтр') : null);
  }

  function Notice(props) {
    var tone = props.tone || 'info';
    return h('div', { className: cx('kms-notice', 'kms-notice--' + tone), role: tone === 'warning' ? 'alert' : 'status' },
      h(Icon, { name: props.icon || (tone === 'warning' ? 'warning' : 'search'), size: 20, strokeWidth: 1.7, className: 'kms-notice__icon' }),
      h('div', { className: 'kms-notice__text' },
        h('p', { className: 'kms-notice__title' }, props.title),
        props.description ? h('p', { className: 'kms-notice__desc' }, props.description) : null),
      props.children ? h('div', { className: 'kms-notice__actions' }, props.children) : null);
  }

  window.Kms = {
    Root: Root, Icon: Icon, Button: Button, SplitButton: SplitButton, Chip: Chip, RelationChip: RelationChip, Select: Select,
    Avatar: Avatar, Person: Person, WorkspaceHeading: WorkspaceHeading, SearchField: SearchField, Sidebar: Sidebar, NavGroup: NavGroup,
    NavItem: NavItem, SidebarFooter: SidebarFooter, AccountMenu: AccountMenu, HomeIntro: HomeIntro, Widget: Widget, WidgetActionsMenu: WidgetActionsMenu,
    CallNumberList: CallNumberList, RecordCard: RecordCard, DataTable: DataTable, PinnedLinks: PinnedLinks, PagePreview: PagePreview,
    EditBar: EditBar, StatusLine: StatusLine, AddWidgetPanel: AddWidgetPanel, EmptyState: EmptyState, Skeleton: Skeleton,
    ConfirmDialog: ConfirmDialog, SearchResult: SearchResult, SearchResults: SearchResults, SearchSummary: SearchSummary,
    SearchFilters: SearchFilters, Notice: Notice, iconNames: Object.keys(PATHS), widgetKinds: WIDGET_KINDS
  };
})();
