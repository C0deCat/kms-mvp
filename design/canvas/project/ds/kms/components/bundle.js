/* @ds-bundle: {"format":4,"namespace":"Kms","components":[{"name":"Root"},{"name":"Icon"},{"name":"Button"},{"name":"SplitButton"},{"name":"Chip"},{"name":"RelationChip"},{"name":"Select"},{"name":"Avatar"},{"name":"Person"},{"name":"WorkspaceHeading"},{"name":"WorkspaceMenu"},{"name":"SearchField"},{"name":"Sidebar"},{"name":"SidebarFooter"},{"name":"NavGroup"},{"name":"NavItem"},{"name":"AccountMenu"},{"name":"HomeIntro"},{"name":"Widget"},{"name":"WidgetActionsMenu"},{"name":"CallNumberList"},{"name":"RecordCard"},{"name":"DataTable"},{"name":"PinnedLinks"},{"name":"PagePreview"},{"name":"EditBar"},{"name":"StatusLine"},{"name":"AddWidgetPanel"},{"name":"EmptyState"},{"name":"Skeleton"},{"name":"ConfirmDialog"},{"name":"SearchSummary"},{"name":"SearchFilters"},{"name":"SearchResult"},{"name":"SearchResults"},{"name":"Notice"},{"name":"Breadcrumbs"},{"name":"PageHeader"},{"name":"Block"},{"name":"QuoteBlock"},{"name":"RoleMenu"},{"name":"Attachment"},{"name":"ChildPages"},{"name":"LinkedView"},{"name":"Backlinks"},{"name":"BlockMenu"},{"name":"InsertMenu"},{"name":"AccessPanel"},{"name":"BlockAccessPopover"},{"name":"MobileBar"},{"name":"MobileDrawer"},{"name":"BottomSheet"},{"name":"SheetActions"},{"name":"SheetMenu"},{"name":"KeyboardBar"},{"name":"GoogleButton"},{"name":"AuthCard"},{"name":"WorkspaceList"},{"name":"FileState"},{"name":"FileAccess"},{"name":"FileTable"},{"name":"FilePeek"},{"name":"Dropzone"},{"name":"UploadQueue"},{"name":"Dialog"},{"name":"DeviceStatus"},{"name":"ModeChoice"},{"name":"PairingCode"},{"name":"HelperWindow"},{"name":"CodeField"},{"name":"DeviceList"},{"name":"JobProgress"},{"name":"PagePicker"},{"name":"Field"},{"name":"AudienceChoice"},{"name":"Stepper"},{"name":"FieldMapping"},{"name":"ImportReport"},{"name":"TaskProgress"},{"name":"PdfViewer"},{"name":"FragmentActions"},{"name":"AudioPlayer"},{"name":"TranscriptTable"},{"name":"RecapDraft"},{"name":"SettingsWindow"},{"name":"SettingRow"},{"name":"MemberList"},{"name":"AiConnection"},{"name":"SourceVersionList"},{"name":"FilterBuilder"},{"name":"PropertyMenu"},{"name":"RecordPeek"},{"name":"PropertyList"},{"name":"TemplateMenu"},{"name":"BoardCanvas"},{"name":"BoardToolbar"},{"name":"BoardItem"},{"name":"RollResult"},{"name":"ModuleBadge"},{"name":"DiceComposer"},{"name":"ChatMessage"},{"name":"ChatPanel"},{"name":"DiceBlock"}]} */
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
    chevronUp: 'M6 15l6-6 6 6',
    cursor: 'M6 3l12 7-5.5 1.5L10 17z',
    note: 'M5 4h14v10l-6 6H5z M13 20v-6h6',
    shape: 'M4 4h9v9H4z M14 17a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0',
    arrowRight: 'M4 12h15 M13 6l6 6-6 6',
    minus: 'M5 12h14',
    fit: 'M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5',
    send: 'M4 12l16-8-5 16-3-7z M12 13l8-9',
    chat: 'M4 5h16v11H10l-5 4v-4H4z',
    move: 'M12 3v18 M3 12h18 M9 6l3-3 3 3 M9 18l3 3 3-3 M6 9l-3 3 3 3 M18 9l3 3-3 3',
    puzzle: 'M9 4a2 2 0 1 1 4 0v1h4v4h1a2 2 0 1 1 0 4h-1v5H13v-1a2 2 0 1 0-4 0v1H5v-5h1a2 2 0 1 0 0-4H5V5h4z',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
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
    dice: 'M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h.01 M12 12h.01 M16 16h.01',
    number: 'M9 4L7 20 M17 4l-2 16 M4 9h16 M3 15h16',
    eyeOff: 'M3 3l18 18 M10 10a3 3 0 0 0 4 4 M6 6a16 16 0 0 0-4 6s4 6 10 6c2 0 4-.7 5-1.5 M9 6.5c1-.3 2-.5 3-.5 6 0 10 6 10 6s-1 2-2.5 3',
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
    translate: 'M4 5.5h8 M8 3.5v2 M10.5 5.5c-.6 3.4-2.7 6.2-6 7.5 M6 8.5c1 2 2.6 3.6 4.5 4.5 M13 20.5l3.8-9 3.7 9 M14.4 17.3h4.9',
    quote: 'M5 7h5v5c0 3-1.5 5-4.5 6 M14 7h5v5c0 3-1.5 5-4.5 6',
    paperclip: 'M19 11.5l-7.1 7.1a4.5 4.5 0 0 1-6.4-6.4l7.8-7.8a3 3 0 0 1 4.2 4.2l-7.8 7.8a1.5 1.5 0 0 1-2.1-2.1l7.1-7.1',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    heading: 'M6 5v14 M17 5v14 M6 12h11',
    list: 'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01',
    listOrdered: 'M10 6h10 M10 12h10 M10 18h10 M4 5l1.5-1v5 M3.5 14.5a1.5 1.5 0 0 1 3 0c0 1-3 2-3 3.5h3',
    users: 'M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M2.5 19c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5 M15 5.2a3 3 0 0 1 0 5.6 M16.5 14.7c2.2.4 3.8 1.9 4.5 4.3',
    menu: 'M4 7h16 M4 12h16 M4 17h16',
    copy: 'M8 8h11v12H8z M5 16V4h11',
    cloudOff: 'M3 3l18 18 M9.5 6.3A5.5 5.5 0 0 1 17.6 10a4 4 0 0 1 2.6 6.8 M6.6 9.4A4.5 4.5 0 0 0 7 18.5h9.5',
    upload: 'M12 16V4 M7 9l5-5 5 5 M5 20h14',
    download: 'M12 4v12 M7 11l5 5 5-5 M5 20h14',
    monitor: 'M3 5h18v11H3z M9 20h6 M12 16v4',
    server: 'M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01',
    image: 'M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M15 9.5h.01',
    mail: 'M4 6h16v12H4z M4 7.5l8 6 8-6',
    google: 'M20 12.3h-8 M20 12.3a8 8 0 1 1-2.4-5.8',
    key: 'M4 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 12.5L20 4 M16.5 7.5l2.5 2.5 M14 10l2 2',
    play: 'M8 5.5v13l10.5-6.5z',
    pause: 'M8 5.5v13 M16 5.5v13',
    chevronLeft: 'M15 6l-6 6 6 6',
    unlink: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-3.3-6.8 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 3.3 6.8 M4 4l16 16'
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
    return h('div', { className: cx('kms-root', props.className), style: props.style,
      inert: props.inert ? '' : undefined, 'aria-hidden': props.inert ? 'true' : undefined }, props.children);
  }

  function Button(props) {
    var hintId = React.useId ? React.useId() : 'kms-hint';
    var variant = props.variant || 'primary';
    var cls = cx('kms-btn', 'kms-btn--' + variant, props.tone === 'danger' && 'kms-btn--ghost-danger', props.size && 'kms-btn--' + props.size, props.unavailable && 'kms-btn--unavailable', props.className);
    var content = h(Fragment, null,
      props.icon ? h(Icon, { name: props.icon, size: variant === 'ghost' ? 18 : 16 }) : null,
      props.iconOnly ? null : props.children);
    var common = {
      className: cls, style: props.style, 'aria-label': props.ariaLabel || props['aria-label'],
      'aria-haspopup': props.hasPopup, 'aria-expanded': props.expanded === undefined ? undefined : String(props.expanded),
      'aria-controls': props.controls, tabIndex: props.tabIndex, onClick: props.onClick,
      'aria-disabled': props.unavailable ? 'true' : undefined, 'aria-describedby': props.hint ? hintId : undefined
    };
    var el = props.href ? h('a', Object.assign({ href: props.href }, common), content)
      : h('button', Object.assign({ type: props.type || 'button', disabled: props.disabled }, common), content);
    if (!props.hint) return el;
    // The hint shows on hover and focus, stays while the pointer is on it, and Escape hides it (WCAG 1.4.13).
    return h('span', { className: cx('kms-hint', props.hintOpen && 'kms-hint--open') }, el,
      h('span', { id: hintId, role: 'tooltip', className: 'kms-hint__bubble' }, props.hint));
  }

  function SplitButton(props) {
    return h('div', { className: 'kms-split' },
      h(Button, { size: 'sm', href: props.href, onClick: props.onClick }, props.children || 'Новая'),
      h(Button, { size: 'sm', icon: 'chevronDown', iconOnly: true, hasPopup: 'menu', href: props.menuHref, expanded: props.expanded, ariaLabel: props.menuLabel || 'Создать из шаблона' }));
  }

  function Chip(props) {
    return h('button', { type: 'button', className: cx('kms-chip', props.active && 'kms-chip--active'), 'aria-pressed': props.active === undefined ? undefined : String(!!props.active), onClick: props.onClick },
      props.icon ? h(Icon, { name: props.icon, size: 15 }) : null, props.children);
  }

  function RelationChip(props) {
    // One line: a long name is cut with an ellipsis and stays whole in the tooltip and the accessible name (ADR 0051).
    var full = typeof props.children === 'string' ? props.children : undefined;
    var inner = h(Fragment, null, h(Icon, { name: 'relation', size: 12, strokeWidth: 2 }), h('span', { className: 'kms-relation__text' }, props.children));
    return props.href === null ? h('span', { className: 'kms-relation', title: full }, inner) : h('a', { className: 'kms-relation', href: props.href || '#', title: full }, inner);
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
    var open = !!(props.expanded && props.children);
    var heading = h('h1', { className: 'kms-heading' }, props.prefix || 'Поиск в пространстве',
      h('button', { type: 'button', className: 'kms-switcher', 'aria-haspopup': 'menu', 'aria-expanded': props.expanded ? 'true' : 'false' },
        '«' + name + '»', h('span', { className: 'kms-vh' }, ' (сменить пространство)'), h(Icon, { name: open ? 'chevronUp' : 'chevronDown', size: 22, strokeWidth: 1.8 })));
    if (!open) return heading;
    // The open switcher: the workspace menu hangs under the heading, over the page.
    return h('div', { className: 'kms-headingwrap' }, heading, h('div', { className: 'kms-headingwrap__menu' }, props.children));
  }

  // The workspace switcher's menu: the person's workspaces, the current one checked, and «Создать пространство».
  function WorkspaceMenu(props) {
    var items = props.items || [];
    var focused = props.focused;
    return h('div', { className: 'kms-menu kms-wsmenu', style: props.style },
      h('div', { role: 'menu', 'aria-label': props.label || 'Пространства' },
        h('div', { role: 'group', 'aria-label': 'Ваши пространства' },
          h('p', { className: 'kms-wsmenu__label', 'aria-hidden': 'true' }, 'Ваши пространства'),
          items.map(function (w, i) {
            return h('a', { key: w.name, href: w.href || '#', role: 'menuitemradio', 'aria-checked': w.current ? 'true' : 'false',
                className: 'kms-menuitem kms-wsmenu__item', 'data-focused': i === focused ? 'true' : undefined, tabIndex: i === focused ? 0 : -1 },
              h('span', { className: 'kms-wslist__tile', 'aria-hidden': 'true' }, (w.name || '?').charAt(0)),
              h('span', { className: 'kms-wsmenu__text' }, h('span', { className: 'kms-menuitem__title' }, w.name), w.meta ? h('span', { className: 'kms-menuitem__hint' }, w.meta) : null),
              w.current ? h(Icon, { name: 'check', size: 18, strokeWidth: 2, color: 'var(--navy)' }) : h('span', null));
          })),
        h('div', { role: 'separator', className: 'kms-menu__sep' }),
        h('a', { href: props.createHref || '#', role: 'menuitem', className: 'kms-menuitem kms-wsmenu__create', 'data-focused': focused === items.length ? 'true' : undefined, tabIndex: focused === items.length ? 0 : -1 },
          h(Icon, { name: 'plus', size: 20, color: 'var(--navy)', strokeWidth: 1.6 }), h('span', { className: 'kms-menuitem__title' }, props.createLabel || 'Создать пространство'))));
  }

  function SearchField(props) {
    var id = React.useId ? React.useId() : 'kms-q';
    var phone = props.layout === 'phone';
    return h('form', { role: 'search', className: cx('kms-search', phone && 'kms-search--phone'), onSubmit: function (e) { e.preventDefault(); } },
      h('label', { htmlFor: id, className: 'kms-vh' }, props.label || 'Поиск'),
      h('div', { className: 'kms-search__field' },
        h(Icon, { name: 'search', size: 20, strokeWidth: 1.7, className: 'kms-search__icon' }),
        h('input', { id: id, type: 'search', className: 'kms-search__input', placeholder: props.placeholder || (phone ? 'Поиск в пространстве' : 'Страницы, записи баз, файлы и фрагменты PDF'), defaultValue: props.defaultValue }),
        props.shortcut === false || phone ? null : h('kbd', { className: 'kms-kbd' }, props.shortcut || 'Ctrl K')),
      h(Button, { type: 'submit', size: phone ? undefined : 'lg' }, props.submitLabel || 'Найти'));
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
      return h('button', { type: 'button', className: cls, style: style, title: props.label, 'aria-current': props.current ? 'page' : undefined, 'aria-label': props.ariaLabel || (account ? 'Меню аккаунта: ' + props.label : undefined),
        'aria-haspopup': account ? 'menu' : undefined, 'aria-expanded': account ? String(!!props.expanded) : undefined, onClick: props.onClick }, inner);
    }
    return h('a', { className: cls, href: props.href || '#', style: style, title: props.label, 'aria-current': props.current ? 'page' : undefined }, inner);
  }

  function AccountMenu(props) {
    var focused = props.focused === undefined ? 0 : props.focused;
    var items = [
      { title: 'Аккаунт', hint: 'Профиль, вход через Google, ключ API', icon: 'user' },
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
      h(Button, { variant: 'secondary', icon: 'layout', className: 'kms-btn--customize', onClick: props.onCustomize }, props.customizeLabel || 'Настроить'));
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
    var cls = cx('kms-widget', 'kms-widget--' + width, props.appearance === 'inline' && 'kms-widget--inline',
      props.editing && 'kms-widget--editing', props.className);
    if (!props.editing) {
      return h('section', { className: cls, 'aria-labelledby': props.hideHeader ? undefined : headingId, style: props.style }, body);
    }
    var phone = props.layout === 'phone';
    var toolbar = h('div', { role: 'toolbar', 'aria-label': 'Виджет «' + name + '»', className: cx('kms-toolbar', phone && 'kms-toolbar--phone') },
      h(Button, { variant: 'ghost', icon: 'grip', iconOnly: true, tabIndex: 0, ariaLabel: phone ? 'Перетащить виджет «' + name + '». Удерживайте и ведите' : 'Перетащить виджет «' + name + '». Пробел — взять, стрелки — переместить', style: { cursor: 'grab' } }),
      h('span', { className: 'kms-toolbar__label' }, h('span', { className: 'kms-toolbar__kind' }, props.kind), phone ? null : ' · ', phone ? null : (width === 'full' ? 'во всю ширину' : 'половина ширины')),
      h(Button, { variant: 'ghost', icon: 'dots', iconOnly: true, tabIndex: -1, hasPopup: phone ? 'dialog' : 'menu', expanded: !!props.menuOpen, controls: props.menuOpen ? menuId : undefined, ariaLabel: 'Действия с виджетом «' + name + '»' }),
      h(Button, { variant: 'ghost', tone: 'danger', icon: 'close', iconOnly: true, tabIndex: -1, ariaLabel: 'Убрать виджет «' + name + '»' }));
    return h('li', { className: cls, style: props.style }, toolbar,
      props.menuOpen && !phone ? h('div', { className: 'kms-toolbar__menu' }, h(WidgetActionsMenu, { id: menuId, label: 'Действия с виджетом «' + name + '»', width: width, focusChecked: true, first: props.first, last: props.last })) : null,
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
      case 'title': return h('a', { href: c.href || '#', className: 'kms-table__title', title: c.text }, h(Icon, { name: c.icon || 'user', size: 16, color: 'var(--navy)', strokeWidth: 1.5 }), h('span', { className: 'kms-table__title-text' }, c.text));
      case 'relation': return h(RelationChip, { href: c.href }, c.text);
      case 'select': return h(Select, { tone: c.tone }, c.text);
      case 'person': return h(Person, { name: c.text, initial: c.initial, size: c.size });
      case 'rollup': return h('span', { className: 'kms-db__rollup' }, c.text);
      case 'date': return h('time', { className: 'kms-db__date', dateTime: c.dateTime }, c.text);
      case 'muted': return h('span', { className: 'kms-table__muted' }, c.text);
      default: return c.text;
    }
  }

  function tableSelection(label, checked, onChange) {
    return h('label', { className: 'kms-db__check' }, h('input', { type: 'checkbox', 'aria-label': label, defaultChecked: checked, onChange: onChange }));
  }

  function databaseControls(db, phone) {
    return h(Fragment, null,
      h('div', { className: 'kms-db__bar' },
        h('nav', { className: 'kms-db__tabs', 'aria-label': 'Представления базы' }, (db.tabs || []).map(function (tab) {
          return h('a', { key: tab.label, href: tab.href || '#', 'aria-current': tab.active ? 'page' : undefined }, tab.label);
        })),
        h('div', { className: 'kms-db__tools' },
          typeof db.search === 'string' ? h(Field, { label: 'Поиск в базе', kind: 'search', hideLabel: true, placeholder: 'Поиск в базе', value: db.search }) : null,
          (db.tools || []).map(function (tool) {
            return h(Button, { key: tool.label, size: 'sm', variant: tool.active ? 'secondary' : 'ghost', iconOnly: !!phone, hasPopup: phone && tool.popup ? 'dialog' : undefined,
              icon: tool.icon, className: 'kms-db__tool', href: tool.href, ariaLabel: tool.label, onClick: tool.onClick }, tool.label);
          }),
          !db.readOnly && db.newLabel ? h(SplitButton, { href: db.newHref, menuHref: db.menuHref, expanded: db.menuOpen }, db.newLabel) : null)),
      db.filters && db.filters.length ? h('div', { className: 'kms-db__filters', 'aria-label': 'Активные фильтры' },
        db.filters.map(function (filter) { return h(Chip, { key: filter.label, active: true, icon: 'filter', onClick: filter.onClick }, filter.label); }),
        db.clearHref ? h(Button, { size: 'sm', variant: 'text', href: db.clearHref }, 'Сбросить фильтры') : null) : null);
  }

  function tableColumnKind(column, rows, index) {
    if (index === 0) return 'title';
    var typed = rows.map(function (row) { return row[index]; }).find(function (cell) {
      return cell && typeof cell === 'object' && cell.kind !== 'empty';
    });
    return typed ? typed.kind : column.icon === 'calendar' ? 'date' : column.icon === 'relation' ? 'relation' : 'text';
  }

  function DataTable(props) {
    if (props.layout === 'phone') return DataList(props);
    var cols = props.columns || [];
    var rows = props.rows || [];
    var db = props.database;
    var selectable = db && db.selectable && !db.readOnly;
    var extend = db && db.addProperty && !db.readOnly;
    var calculations = db && db.calculations;
    var kinds = cols.map(function (column, index) { return tableColumnKind(column, rows, index); });
    var tableLabel = db && db.label || 'Таблица записей';
    var table = h('div', { className: cx('kms-tablewrap kms-record-table-wrap', selectable && 'kms-tablewrap--selectable'), style: props.flush === false ? { margin: 0 } : undefined,
        tabIndex: 0, role: 'region', 'aria-label': tableLabel },
      h('table', { className: 'kms-table kms-record-table', style: props.minWidth ? { minWidth: props.minWidth } : undefined, 'aria-label': tableLabel },
        h('thead', null, h('tr', null,
          selectable ? h('th', { className: 'kms-db__selection', scope: 'col' }, tableSelection('Выбрать все видимые записи', db.selectedRows && rows.length > 0 && db.selectedRows.length === rows.length, db.onSelectAll)) : null,
          cols.map(function (c, i) {
            return h('th', { key: i, scope: 'col', className: cx('kms-record-table__col--' + kinds[i], i === 0 && 'kms-db__titlecell') }, c.href || c.onOpen
              ? h(Button, { variant: 'ghost', size: 'sm', icon: c.icon, href: c.href, onClick: c.onOpen, ariaLabel: 'Свойство: ' + c.label }, c.label)
              : h('span', null, c.icon ? h(Icon, { name: c.icon, size: 14 }) : null, c.label));
          }),
          extend ? h('th', { scope: 'col' }, h(Button, { variant: 'ghost', size: 'sm', icon: 'plus', iconOnly: true, ariaLabel: 'Добавить свойство', onClick: db.onAddProperty })) : null)),
        h('tbody', null, rows.map(function (r, i) {
          var first = r[0];
          var title = first && first.text || (typeof first === 'string' ? first : 'Запись');
          var selected = !!(selectable && (db.selectedRows || []).indexOf(i) >= 0);
          var open = db && db.openRow === i;
          return h('tr', { key: i, 'data-selected': selected ? '' : undefined, 'data-open': open ? '' : undefined },
            selectable ? h('td', { className: 'kms-db__selection' }, tableSelection('Выбрать «' + title + '»', selected, db.onSelectRow ? function (e) { db.onSelectRow(i, e.target.checked); } : undefined)) : null,
            r.map(function (c, j) {
              var cell = renderCell(c);
              if (typeof c === 'string' && c.length > 18) {
                cell = h('span', { className: 'kms-record-table__text', title: c, tabIndex: 0 }, c);
              }
              if (db && j === 0 && first && first.kind === 'title') {
                cell = h('div', { className: 'kms-db__title' }, cell, h('span', { className: 'kms-db__open' },
                  h(Button, { size: 'sm', variant: 'ghost', icon: 'externalLink', iconOnly: true, className: 'kms-db__open-button', href: first.href, ariaLabel: 'Открыть «' + title + '»' }, 'Открыть')));
              }
              return h('td', { key: j, className: cx('kms-record-table__col--' + kinds[j], j === 0 && 'kms-db__titlecell') }, cell);
            }),
            extend ? h('td', null) : null);
        })),
        props.footer === false ? null : h('tfoot', null, !db
          ? h('tr', null,
              h('td', null, h('button', { type: 'button', className: 'kms-table__new' }, h(Icon, { name: 'plus', size: 15, strokeWidth: 1.8 }), props.newLabel || 'Новая запись')),
              h('td', { colSpan: Math.max(1, cols.length - 1), className: 'kms-table__count' }, 'Количество ', h('b', null, String(props.count !== undefined ? props.count : rows.length))))
          : h(Fragment, null,
              !db.readOnly ? h('tr', null, h('td', { colSpan: cols.length + Number(!!selectable) + Number(!!extend) },
                h(Button, { size: 'sm', variant: 'text', icon: 'plus', href: db.newHref }, props.newLabel || 'Новая запись'))) : null,
              calculations ? h('tr', null,
                selectable ? h('td', null) : null,
                cols.map(function (col, i) {
                  var result = calculations[i];
                  return h('td', { key: i, className: 'kms-db__calc' }, result
                    ? h(Fragment, null, result.label, ' ', h('b', null, result.value))
                    : null);
                }),
                extend ? h('td', null) : null) : null))));
    if (!db) return table;
    return h('div', { className: 'kms-db' }, databaseControls(db), table, props.children);
  }

  // The phone layout of DataTable (ADR 0053): each row is a card with its title and the view's properties,
  // labelled by their column. Empty values read «—», as in the table.
  function DataList(props) {
    var cols = props.columns || [];
    var rows = props.rows || [];
    var db = props.database;
    var list = h('ul', { className: 'kms-dtlist', 'aria-label': db ? db.label : props.label },
      rows.map(function (r, i) {
        var first = r[0];
        var title = first && first.kind === 'title' ? first : { kind: 'title', text: typeof first === 'string' ? first : (first && first.text) || 'Запись' };
        var open = db && db.openRow === i;
        // A long press starts selection; then each card shows its checkbox (ADR 0053).
        var selecting = db && db.selectedRows && !db.readOnly;
        var selected = !!(selecting && db.selectedRows.indexOf(i) >= 0);
        return h('li', { key: i, className: cx('kms-dtcard', selecting && 'kms-dtcard--selecting'), 'data-open': open ? '' : undefined, 'data-selected': selected ? '' : undefined },
          h('h4', { className: 'kms-dtcard__title' }, selecting ? h('label', { className: 'kms-dtcard__check' },
            h('input', { type: 'checkbox', defaultChecked: selected, 'aria-label': 'Выбрать «' + title.text + '»' })) : null, renderCell(title)),
          h('dl', { className: 'kms-dtcard__props' }, r.slice(1).map(function (c, j) {
            var col = cols[j + 1] || {};
            return h(Fragment, { key: j }, h('dt', null, col.icon ? h(Icon, { name: col.icon, size: 14 }) : null, col.label), h('dd', null, renderCell(c)));
          })));
      }));
    // The view's calculations follow the count, each named by its property.
    var calcs = db && db.calculations ? db.calculations.map(function (c, i) { return c && i > 0 ? h('span', { key: i }, (c.label.indexOf(' ') > 0 ? c.label : (cols[i] || {}).label + ': ' + c.label.toLowerCase()) + ' ', h('b', null, String(c.value))) : null; }) : null;
    // An empty list leaves the footer to the empty state that follows it.
    var foot = props.footer === false || !rows.length ? null : h('div', { className: 'kms-dtlist__foot' },
      db && db.readOnly ? h('span', null) : h(Button, { variant: 'text', icon: 'plus', href: db && db.newHref, className: 'kms-dtlist__new' }, props.newLabel || 'Новая запись'),
      h('span', { className: 'kms-table__count' }, 'Количество ', h('b', null, String(props.count !== undefined ? props.count : rows.length)), calcs ? h('span', { className: 'kms-dtlist__calcs' }, calcs) : null));
    var body = h('div', { className: 'kms-dtlistwrap' }, list, foot);
    if (!db) return body;
    return h('div', { className: 'kms-db kms-db--phone' }, databaseControls(db, true), body, props.children);
  }

  function PinnedLinks(props) {
    return h(Fragment, null,
      h('ul', { className: cx('kms-pins', props.layout === 'phone' && 'kms-pins--phone') }, (props.items || []).map(function (it, i) {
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
    if (props.layout === 'phone') {
      return h('div', { className: 'kms-editbar kms-editbar--phone' },
        h('div', { className: 'kms-editbar__text' },
          h('h2', { id: props.id, className: 'kms-editbar__title' }, props.title || 'Настройка главной'),
          h('p', { className: 'kms-editbar__desc' }, props.description || 'Изменения сохраняются сразу и видны только вам.')),
        h(Button, { variant: 'secondary', icon: 'dots', iconOnly: true, hasPopup: 'dialog', expanded: !!props.moreOpen, ariaLabel: 'Главная по умолчанию: установить или вернуть', className: 'kms-editbar__more' }),
        h(Button, { style: { padding: '0 20px', fontWeight: 600, minHeight: 44 } }, props.doneLabel || 'Готово'));
    }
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
      h('div', { className: 'kms-result__main' },
        h('div', { className: 'kms-result__meta' }, badge,
          props.source ? h('span', { className: 'kms-result__source' }, renderSubtitle(props.source)) : null,
          props.callNumber ? h('span', { className: 'kms-result__locator' }, props.callNumber) : null),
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
    return h('div', { className: cx('kms-summary', props.layout === 'phone' && 'kms-summary--phone') },
      h('h2', { className: 'kms-summary__title' }, h('span', { role: 'status' }, shown, ' по запросу ', h('q', null, props.query))),
      visible > 0 ? h('button', { type: 'button', className: 'kms-chip', 'aria-haspopup': 'listbox' },
        props.sortLabel || 'Сначала самые подходящие', h(Icon, { name: 'chevronDown', size: 15 })) : null);
  }

  function SearchFilters(props) {
    var items = props.items || [];
    var anyActive = items.some(function (f) { return f.active && !f.all; });
    var strip = React.useRef();
    // On a phone the strip scrolls sideways, so an active type filter is brought to its start edge.
    React.useEffect(function () {
      var el = strip.current;
      if (props.layout !== 'phone' || !anyActive || !el) return;
      var on = el.querySelector('.kms-chip--active');
      if (on) el.scrollLeft = on.offsetLeft - el.offsetLeft - 16;
    }, [props.layout, anyActive]);
    return h('div', { ref: strip, className: cx('kms-filters', props.layout === 'phone' && 'kms-filters--phone'), role: 'group', 'aria-label': props.label || 'Фильтр по типу' },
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
      props.children ? h('div', { className: 'kms-notice__actions' }, props.children) : null,
      props.dismissible ? h(Button, { variant: 'ghost', size: 'sm', icon: 'close', iconOnly: true, ariaLabel: props.dismissLabel || 'Скрыть сообщение', className: 'kms-notice__close', onClick: props.onDismiss }) : null);
  }

  // ---- Page and editor (screen 3, ADR 0027) ----

  // Inline parts for page text: a string, {strong}, {em}, {link, href}, {page, href} (a link to a KMS page),
  // {deleted} (a link to a page that no longer exists), {lang, text}.
  function renderParts(parts) {
    if (parts === undefined || parts === null) return null;
    if (!Array.isArray(parts)) return parts;
    return parts.map(function (p, i) {
      if (typeof p === 'string') return h(Fragment, { key: i }, p);
      if (p.strong) return h('strong', { key: i }, p.strong);
      if (p.em) return h('em', { key: i }, p.em);
      // A link whose target does not exist yet. Following it offers to create the target with the link's name (ADR 0038).
      // `missingNote` agrees with the target's gender, for example «ещё не создан» for a GM screen board.
      if (p.page && p.missing) return h('a', { key: i, href: p.href || '#', className: 'kms-pagelink kms-pagelink--missing', 'aria-label': p.page + ' — ' + (p.missingNote || 'ещё не создана') + ', создать' },
        h(Icon, { name: p.icon || 'page', size: 15, strokeWidth: 1.6 }), p.page, h('span', { className: 'kms-pagelink__note', 'aria-hidden': 'true' }, ' (' + (p.missingNote || 'ещё не создана') + ')'));
      if (p.page) return h('a', { key: i, href: p.href || '#', className: 'kms-pagelink' }, h(Icon, { name: p.icon || 'page', size: 15, strokeWidth: 1.6 }), p.page);
      if (p.deleted) return h('span', { key: i, className: 'kms-pagelink kms-pagelink--deleted', title: 'Страница удалена' }, h(Icon, { name: 'page', size: 15, strokeWidth: 1.6 }), h('s', null, p.deleted), h('span', { className: 'kms-pagelink__note' }, ' (страница удалена)'));
      if (p.link) return h('a', { key: i, href: p.href || '#' }, p.link);
      if (p.lang) return h('span', { key: i, lang: p.lang }, p.text);
      return h(Fragment, { key: i }, p.text);
    });
  }

  function audienceLabel(a) {
    if (!a) return '';
    var names = a.names || [];
    var more = a.more || 0;
    var text = 'Только ' + names.join(', ');
    if (more) text += ' и ещё ' + more;
    return text;
  }

  function Breadcrumbs(props) {
    var items = props.items || [];
    return h('nav', { className: 'kms-crumbs', 'aria-label': props.label || 'Путь к странице' },
      h('ol', null, items.map(function (it, i) {
        var last = i === items.length - 1;
        return h('li', { key: i },
          i ? h(Icon, { name: 'chevronRight', size: 14, strokeWidth: 1.8, className: 'kms-crumbs__sep' }) : null,
          last ? h('span', { 'aria-current': 'page' }, it.text) : h('a', { href: it.href || '#' }, it.text));
      })));
  }

  var SAVE_STATES = {
    saved: { icon: 'check', text: 'Сохранено' },
    saving: { icon: 'refresh', text: 'Сохраняется…' },
    offline: { icon: 'cloudOff', text: 'Нет связи. Изменения сохранятся, когда она вернётся' }
  };

  function PageHeader(props) {
    var save = props.save ? SAVE_STATES[props.save] : null;
    var boardLayout = props.layout === 'board';
    var title = h('h1', { className: cx('kms-pagetitle', props.placeholder && !props.title && 'kms-pagetitle--empty') }, props.title || props.placeholder);
    var breadcrumbs = props.breadcrumbs ? h(Breadcrumbs, { items: props.breadcrumbs }) : null;
    var nav = boardLayout && props.navigationHref ? h(Button, { variant: 'ghost', icon: props.navigationOpen ? 'sidebarCollapse' : 'sidebarExpand',
      iconOnly: true, ariaLabel: props.navigationOpen ? 'Закрыть навигацию пространства' : 'Открыть навигацию пространства',
      expanded: !!props.navigationOpen, href: props.navigationHref }) : null;
    return h('header', { className: cx('kms-pagehead', boardLayout && 'kms-pagehead--board') },
      h('div', { className: 'kms-pagehead__bar' },
        boardLayout ? h('div', { className: 'kms-pagehead__board-name' }, nav,
          h('div', { className: 'kms-pagehead__board-title' },
            title,
            props.backHref || breadcrumbs ? h('div', { className: 'kms-pagehead__board-path' },
              props.backHref ? h(Button, { variant: 'text', size: 'sm', icon: 'chevronLeft', href: props.backHref,
                ariaLabel: 'К плану сессии' }, 'К плану') : null,
              breadcrumbs) : null)) : (breadcrumbs || h('span', null)),
        h('div', { className: 'kms-pagehead__tools' },
          boardLayout && props.modeLabel ? h('span', { className: 'kms-pagehead__board-mode' }, h(Icon, { name: 'eye', size: 15 }), props.modeLabel) : null,
          props.actions || props.children || null,
          save ? h('span', { role: 'status', className: cx('kms-savestate', 'kms-savestate--' + props.save) }, h(Icon, { name: save.icon, size: 15, strokeWidth: 1.8 }), save.text) : null,
          props.access === false ? null : h(Button, { variant: 'secondary', size: 'sm', icon: props.accessIcon || 'users', href: props.accessHref,
            hasPopup: 'dialog', expanded: props.accessHref ? !!props.accessOpen : (props.accessOpen ? true : undefined) }, props.accessLabel || 'Доступ'),
          props.menu === false ? null : h(Button, { variant: 'ghost', icon: 'dots', iconOnly: true, hasPopup: 'menu', ariaLabel: 'Действия со страницей' }))),
      boardLayout ? null : title,
      props.houseRule ? h('p', { className: 'kms-pagehead__rule' }, h('span', { className: 'kms-badge kms-badge--rule' }, 'Домашнее правило'),
        ' Заменяет ', props.houseRule.href ? h('a', { href: props.houseRule.href, lang: props.houseRule.lang }, props.houseRule.text) : h('span', { lang: props.houseRule.lang }, props.houseRule.text)) : null,
      props.meta ? h('p', { className: 'kms-pagehead__meta' }, renderSubtitle(props.meta)) : null);
  }

  function BlockGutter(props) {
    return h('div', { className: 'kms-block__gutter' },
      h('button', { type: 'button', className: 'kms-block__btn', 'aria-label': 'Добавить блок ниже', tabIndex: -1 }, h(Icon, { name: 'plus', size: 16, strokeWidth: 1.8 })),
      h('button', { type: 'button', className: 'kms-block__btn', 'aria-label': 'Действия с блоком. Перетащите, чтобы переместить', 'aria-haspopup': 'menu', 'aria-expanded': props.menuOpen ? 'true' : 'false', tabIndex: -1, style: { cursor: 'grab' } }, h(Icon, { name: 'grip', size: 16 })));
  }

  function Block(props) {
    var kind = props.kind || 'p';
    var content;
    if (kind === 'ul' || kind === 'ol') {
      content = h(kind, { className: 'kms-block__list' }, (props.items || []).map(function (it, i) { return h('li', { key: i }, renderParts(it)); }));
    } else if (kind === 'h2' || kind === 'h3') {
      content = h(kind, { className: 'kms-block__' + kind }, renderParts(props.content));
    } else if (kind === 'custom') {
      content = props.children;
    } else {
      var empty = props.content === undefined && !props.children;
      content = h('p', { className: cx('kms-block__p', empty && props.placeholder && 'kms-block__p--empty'), 'data-placeholder': empty ? props.placeholder : undefined },
        renderParts(props.content), props.children,
        props.caret ? h('span', { className: 'kms-caret', 'aria-hidden': 'true' }) : null);
    }
    // Only the member who restricted the block and the page owner may change its audience (ADR 0027).
    var canChange = props.restricted && props.restricted.canChange !== false;
    var label = props.restricted ? (canChange
      ? h('button', { type: 'button', className: 'kms-restricted__label', 'aria-haspopup': 'dialog', 'aria-expanded': props.accessOpen ? 'true' : 'false',
          'aria-label': audienceLabel(props.restricted) + '. Изменить, кто видит блок' },
          h(Icon, { name: 'lock', size: 14, strokeWidth: 1.8 }), audienceLabel(props.restricted))
      : h('span', { className: 'kms-restricted__label kms-restricted__label--static' },
          h(Icon, { name: 'lock', size: 14, strokeWidth: 1.8 }), audienceLabel(props.restricted))) : null;
    var inner = props.restricted ? h('div', { className: 'kms-restricted' },
      label,
      h('div', { className: 'kms-restricted__body' }, content)) : content;
    return h('div', { className: cx('kms-block', props.active && 'kms-block--active', props.selected && 'kms-block--selected', props.restricted && 'kms-block--restricted'), style: props.style },
      props.editable ? h(BlockGutter, { menuOpen: props.menuOpen }) : null,
      inner,
      props.popover ? h('div', { className: 'kms-block__popover' }, props.popover) : null);
  }

  function QuoteBlock(props) {
    var src = props.source || {};
    var replaces = props.role === 'replaces';
    var srcText = src.kind === 'reference'
      ? [h('span', { key: 's', className: 'kms-badge kms-badge--service' }, h(Icon, { name: 'externalLink', size: 12, strokeWidth: 1.8 }), 'Справочник ' + (src.service || '')), ' ', src.title]
      : [h(Icon, { key: 'i', name: 'pdf', size: 15, strokeWidth: 1.6 }), ' ', src.file, src.page ? ' · с. ' + src.page : null];
    if (src.kind === 'reference' && src.lang) srcText[2] = h('span', { key: 't', lang: src.lang }, src.title);
    var srcName = src.kind === 'reference' ? ((src.service || '') + ' · ' + (src.title || '')) : ((src.file || '') + (src.page ? ', с. ' + src.page : ''));
    var roleControl = props.editable
      ? h('button', { type: 'button', className: cx('kms-rolebtn', replaces && 'kms-rolebtn--on'), 'aria-haspopup': 'menu', 'aria-expanded': props.roleMenuOpen ? 'true' : 'false',
          'aria-label': 'Роль цитаты из ' + srcName + ': ' + (replaces ? 'Заменяет' : 'нет') },
          'Роль: ', h('b', null, replaces ? 'Заменяет' : 'нет'), h(Icon, { name: 'chevronDown', size: 14, strokeWidth: 1.8 }))
      : replaces ? h('span', { className: 'kms-badge kms-badge--rule' }, 'Заменяет') : null;
    var quote = h('figure', { className: cx('kms-quote', replaces && 'kms-quote--replaces') },
      h(Icon, { name: 'quote', size: 20, strokeWidth: 1.6, className: 'kms-quote__mark' }),
      h('blockquote', { className: 'kms-quote__text', lang: props.lang, cite: src.href }, renderParts(props.excerpt)),
      h('figcaption', { className: 'kms-quote__foot' },
        h('span', { className: 'kms-quote__src' }, srcText),
        h('a', { href: src.href || '#', className: 'kms-quote__open' }, src.kind === 'reference' ? 'Открыть в справочнике' : 'Открыть в источнике',
          src.kind === 'reference' ? h(Icon, { name: 'externalLink', size: 13, strokeWidth: 1.8 }) : null),
        roleControl ? h('span', { className: 'kms-quote__role' }, roleControl) : null),
      props.roleMenuOpen ? h('div', { className: 'kms-quote__menu' }, h(RoleMenu, { value: props.role, focus: props.roleFocus })) : null);
    return h(Block, { kind: 'custom', editable: props.editable, active: props.active, restricted: props.restricted }, quote);
  }

  function RoleMenu(props) {
    var v = props.value || 'none';
    function item(val, title, hint) {
      var on = v === val;
      return h('button', { type: 'button', role: 'menuitemradio', 'aria-checked': String(on), className: 'kms-menuitem', 'data-focused': (props.focus ? props.focus === val : on && props.focusChecked !== false) ? 'true' : undefined, tabIndex: (props.focus ? props.focus === val : on) ? 0 : -1 },
        on ? h(Icon, { name: 'check', size: 18, strokeWidth: 2, color: 'var(--navy)' }) : h('span', null),
        h('span', null, h('span', { className: 'kms-menuitem__title' }, title), hint ? h('span', { className: 'kms-menuitem__hint' }, hint) : null));
    }
    var phone = props.layout === 'phone';
    return h('div', { role: 'menu', 'aria-label': 'Роль ссылки', className: cx('kms-menu', phone && 'kms-menu--sheet'), style: phone ? undefined : { width: 340 } },
      item('none', 'Без роли', 'Обычная цитата с ссылкой на источник.'),
      item('replaces', 'Заменяет', 'Страница становится домашним правилом. В поиске по этому пространству она стоит выше оригинала.'),
      h('p', { className: 'kms-menu__foot' }, 'Роль «Заменяет» добавляет модуль НРИ.'));
  }

  function Attachment(props) {
    var state = props.state || 'ready';
    var err = state === 'error';
    return h(Block, { kind: 'custom', editable: props.editable, active: props.active },
      h('div', { className: cx('kms-attach', err && 'kms-attach--error') },
        h(Icon, { name: err ? 'warning' : (props.icon || 'pdf'), size: 22, strokeWidth: 1.5, className: 'kms-attach__icon' }),
        h('div', { className: 'kms-attach__text' },
          state === 'ready' ? h('a', { href: props.href || '#', className: 'kms-attach__name' }, props.name) : h('span', { className: 'kms-attach__name' }, props.name),
          h('span', { className: 'kms-attach__meta', role: state === 'ready' ? undefined : 'status' },
            state === 'uploading' ? 'Загружается… ' + (props.progress || 0) + '%' : err ? (props.error || 'Не удалось загрузить файл.') : renderSubtitle(props.meta)),
          state === 'uploading' ? h('span', { className: 'kms-attach__bar', 'aria-hidden': 'true' }, h('span', { style: { width: (props.progress || 0) + '%' } })) : null),
        err ? h('div', { className: 'kms-attach__actions' },
          h(Button, { variant: 'secondary', size: 'sm', icon: 'refresh' }, 'Повторить'),
          h(Button, { variant: 'text' }, 'Убрать'))
          : state === 'ready' ? h('a', { href: props.href || '#', className: 'kms-attach__open' }, props.openLabel || 'Открыть') : null));
  }

  function ChildPages(props) {
    return h(Block, { kind: 'custom', editable: props.editable, active: props.active },
      h('ul', { className: 'kms-children', 'aria-label': props.label || 'Вложенные страницы' }, (props.items || []).map(function (it, i) {
        return h('li', { key: i }, h('a', { href: it.href || '#', className: 'kms-child' },
          h(Icon, { name: it.icon || 'page', size: 18, strokeWidth: 1.5, color: 'var(--navy)' }),
          h('span', { className: 'kms-child__title' }, it.title),
          it.meta ? h('span', { className: 'kms-child__meta' }, it.meta) : null));
      })));
  }

  function LinkedView(props) {
    var id = React.useId ? React.useId() : 'kms-lv';
    var body;
    // A member who cannot open the source gets no trace of the view (US-49, ADR 0027).
    if (props.state === 'noaccess') return null;
    if (props.state === 'empty') {
      body = h('p', { className: 'kms-note', style: { padding: '12px 0' } }, props.emptyText || 'Нет записей под этот фильтр.');
    } else if (props.layout === 'cards') {
      body = h('ul', { className: 'kms-lvcards' }, (props.cards || []).map(function (c, i) { return h('li', { key: i }, h(RecordCard, c)); }));
    } else {
      body = h(DataTable, { columns: props.columns, rows: props.rows, count: props.count, footer: props.footer, newLabel: props.newLabel, minWidth: props.minWidth, flush: false, layout: props.layout === 'phone' ? 'phone' : undefined });
    }
    return h(Block, { kind: 'custom', editable: props.editable, active: props.active },
      h('section', { className: 'kms-linkedview', 'aria-labelledby': id },
        h('div', { className: 'kms-linkedview__head' },
          h('h3', { id: id, className: 'kms-linkedview__title' }, h(Icon, { name: 'database', size: 16, strokeWidth: 1.6, color: 'var(--navy)' }),
            props.href === null ? props.title : h('a', { href: props.href || '#' }, props.title)),
          props.subtitle ? h('span', { className: 'kms-linkedview__sub' }, renderSubtitle(props.subtitle)) : null),
        props.hiddenFor ? h('p', { className: 'kms-note kms-linkedview__hidden' }, h(Icon, { name: 'lock', color: 'var(--restricted-ink)' }), props.hiddenFor) : null,
        body));
  }

  function Backlinks(props) {
    var id = React.useId ? React.useId() : 'kms-bl';
    var items = props.items || [];
    return h('section', { className: 'kms-backlinks', 'aria-labelledby': id },
      h('h2', { id: id, className: 'kms-backlinks__title' }, props.title || 'Ссылаются на эту страницу', h('span', { className: 'kms-chip__count' }, String(items.length))),
      items.length ? h('ul', null, items.map(function (it, i) {
        return h('li', { key: i }, h('a', { href: it.href || '#', className: 'kms-pagelink' }, h(Icon, { name: it.icon || 'page', size: 15, strokeWidth: 1.6 }), it.title),
          it.context ? h('span', { className: 'kms-backlinks__ctx' }, ' — ', it.context) : null);
      })) : h('p', { className: 'kms-note' }, props.emptyText || 'Других страниц со ссылкой сюда пока нет.'));
  }

  function BlockMenu(props) {
    if (props.layout === 'phone') return h(SheetMenu, { label: props.label || 'Действия с блоком', items: [
      { icon: 'text', label: 'Превратить в…', chevron: true },
      { icon: 'lock', label: 'Кто видит блок…', chevron: true },
      { icon: 'copy', label: 'Дублировать' },
      { icon: 'link', label: 'Скопировать ссылку на блок' },
      { separator: true },
      { icon: 'arrowUp', label: 'Переместить выше', unavailable: props.first },
      { icon: 'arrowDown', label: 'Переместить ниже', unavailable: props.last },
      { separator: true },
      { icon: 'trash', label: 'Удалить блок', danger: true }] });
    function item(icon, label, extra) {
      return h('button', Object.assign({ type: 'button', role: 'menuitem', className: 'kms-menuitem', tabIndex: -1 }, extra),
        h(Icon, { name: icon, size: 16, color: extra && extra.danger ? 'var(--danger)' : 'var(--navy)', strokeWidth: 1.7 }), label);
    }
    return h('div', { role: 'menu', 'aria-label': props.label || 'Действия с блоком', className: 'kms-menu kms-menu--compact', style: { width: 260 } },
      item('text', 'Превратить в…', { 'aria-haspopup': 'menu' }),
      item('lock', 'Кто видит блок…', { 'aria-haspopup': 'dialog', 'data-focused': props.focusAccess ? 'true' : undefined }),
      item('copy', 'Дублировать'),
      item('link', 'Скопировать ссылку на блок'),
      h('div', { role: 'separator', className: 'kms-menu__sep' }),
      item('arrowUp', 'Переместить выше', { disabled: props.first }),
      item('arrowDown', 'Переместить ниже', { disabled: props.last }),
      h('div', { role: 'separator', className: 'kms-menu__sep' }),
      h('button', { type: 'button', role: 'menuitem', className: 'kms-menuitem kms-menuitem--danger', tabIndex: -1 }, h(Icon, { name: 'trash', size: 16, strokeWidth: 1.7 }), 'Удалить блок'));
  }

  var INSERT_GROUPS = [
    { label: 'Текст', items: [
      { icon: 'text', title: 'Текст' }, { icon: 'heading', title: 'Заголовок' }, { icon: 'list', title: 'Список' },
      { icon: 'listOrdered', title: 'Нумерованный список' }, { icon: 'quote', title: 'Цитата', hint: 'Вставьте ссылку на фрагмент PDF или статью справочника' }] },
    { label: 'Страницы и данные', items: [
      { icon: 'page', title: 'Вложенная страница' }, { icon: 'link', title: 'Ссылка на страницу', hint: 'Или наберите «@» в тексте' },
      { icon: 'database', title: 'Связанное представление', hint: 'Таблица из базы со своим фильтром' }, { icon: 'paperclip', title: 'Файл', hint: 'Загрузить или выбрать из файлов пространства' }] }
  ];

  function InsertMenu(props) {
    var q = (props.query || '').toLowerCase();
    var focused = props.focused || 0;
    var n = -1;
    var menuGroups = props.recordCards
      ? INSERT_GROUPS.concat([{ label: 'Записи', items: [{ icon: 'card', title: 'Карточка записи', hint: 'Выбрать существующую запись из базы' }] }])
      : INSERT_GROUPS;
    // Module blocks come last, in a group named after the module (ADR 0050).
    if (props.moduleBlocks) menuGroups = menuGroups.concat([{ label: 'Модуль НРИ', items: [{ icon: 'dice', title: 'Бросок кубиков', hint: 'Бросок по выражению NdM+K с историей', href: props.diceHref }] }]);
    var groups = menuGroups.map(function (g) {
      return { label: g.label, items: g.items.filter(function (it) { return !q || it.title.toLowerCase().indexOf(q) >= 0; }) };
    }).filter(function (g) { return g.items.length; });
    var phone = props.layout === 'phone';
    return h('div', { className: cx('kms-menu kms-insert', phone && 'kms-menu--sheet'), style: phone ? undefined : { width: 320 } },
      h('p', { className: 'kms-insert__query' }, '/', props.query ? null : ' ', props.query || h('span', { className: 'kms-insert__hint' }, 'Выберите тип блока или продолжайте печатать')),
      groups.length ? h('div', { role: 'listbox', 'aria-label': 'Вставить блок' }, groups.map(function (g) {
        return h('div', { key: g.label, role: 'group', 'aria-label': g.label },
          h('p', { className: 'kms-insert__group', 'aria-hidden': 'true' }, g.label),
          g.items.map(function (it) {
            n++;
            return h(it.href ? 'a' : 'div', { href: it.href, key: it.title, role: 'option', 'aria-selected': String(n === focused),
              className: 'kms-menuitem', 'data-focused': n === focused ? 'true' : undefined },
              h(Icon, { name: it.icon, size: 20, color: 'var(--navy)', strokeWidth: 1.5 }),
              h('span', null, h('span', { className: 'kms-menuitem__title' }, it.title), it.hint ? h('span', { className: 'kms-menuitem__hint' }, it.hint) : null));
          }));
      })) : h('p', { className: 'kms-note', style: { padding: '8px 10px' } }, 'Нет такого блока. Нажмите Esc, чтобы оставить «/» в тексте.'),
      phone ? null : h('p', { className: 'kms-menu__foot' }, '↑ ↓ выбрать · Enter вставить · Esc закрыть'));
  }

  var ACCESS_LEVELS = ['Может редактировать', 'Может читать', 'Нет доступа'];

  function AccessPanel(props) {
    var id = React.useId ? React.useId() : 'kms-ap';
    var phone = props.layout === 'phone';
    var inline = props.layout === 'inline';
    var dialog = !phone && !inline;
    return h('div', { role: dialog ? 'dialog' : undefined, 'aria-modal': props.modal && dialog ? 'true' : undefined, 'aria-labelledby': dialog ? id : undefined, className: cx('kms-access', !inline && 'kms-menu', phone && 'kms-menu--sheet', inline && 'kms-access--inline'), style: props.style },
      !dialog ? null : h('div', { className: 'kms-access__head' },
        h('h2', { id: id, className: 'kms-access__title' }, props.title || 'Доступ к странице'),
        h(Button, { variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: props.closeHref ? 'Закрыть настройки доступа' : 'Закрыть', href: props.closeHref })),
      props.inherited ? h('p', { className: 'kms-access__note' }, props.inherited) : null,
      props.readOnly ? null : h('div', { className: 'kms-access__add' },
        h('label', { className: 'kms-access__addlabel', htmlFor: id + '-add' }, props.addLabel || 'Добавить участника'),
        h('input', { id: id + '-add', className: 'kms-access__input', placeholder: props.addPlaceholder || 'Имя участника пространства' }),
        h(Button, { size: 'sm' }, 'Добавить')),
      h('ul', { className: 'kms-access__list', 'aria-label': 'Участники с доступом' }, (props.members || []).map(function (m, i) {
        return h('li', { key: i, className: 'kms-access__row' },
          h(Avatar, { initial: m.initial || m.name.charAt(0), size: 28, tone: m.you ? 'amber' : 'navy' }),
          h('span', { className: 'kms-access__who' }, h('span', { className: 'kms-access__name' }, m.name, m.you ? ' (вы)' : ''), m.hint ? h('span', { className: 'kms-access__hint' }, m.hint) : null),
          m.fixed || props.readOnly ? h('span', { className: 'kms-access__level kms-access__level--fixed' }, m.level)
            : h('button', { type: 'button', className: 'kms-access__level', 'aria-haspopup': 'listbox', 'aria-label': 'Доступ для ' + m.name + ': ' + m.level }, m.level, h(Icon, { name: 'chevronDown', size: 14, strokeWidth: 1.8 })));
      })),
      props.general ? h('div', { className: 'kms-access__general' },
        h(Icon, { name: 'users', size: 18, strokeWidth: 1.6, color: 'var(--navy)' }),
        h('span', { className: 'kms-access__who' }, h('span', { className: 'kms-access__name' }, props.general.label), props.general.hint ? h('span', { className: 'kms-access__hint' }, props.general.hint) : null),
        props.readOnly ? h('span', { className: 'kms-access__level kms-access__level--fixed' }, props.general.level)
          : h('button', { type: 'button', className: 'kms-access__level', 'aria-haspopup': 'listbox', 'aria-label': props.general.label + ': ' + props.general.level }, props.general.level, h(Icon, { name: 'chevronDown', size: 14, strokeWidth: 1.8 }))) : null,
      props.footer ? h('p', { className: 'kms-access__note', style: { margin: 0 } }, props.footer) : null);
  }

  function BlockAccessPopover(props) {
    var id = React.useId ? React.useId() : 'kms-ba';
    var phone = props.layout === 'phone';
    return h('div', { role: phone ? undefined : 'dialog', 'aria-labelledby': phone ? undefined : id, className: cx('kms-menu kms-access', phone && 'kms-menu--sheet'), style: phone ? props.style : Object.assign({ width: 340 }, props.style) },
      phone ? null : h('div', { className: 'kms-access__head' },
        h('h2', { id: id, className: 'kms-access__title' }, 'Кто видит этот блок'),
        h(Button, { variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Закрыть' })),
      h('fieldset', { className: 'kms-access__checks' },
        h('legend', { className: 'kms-vh' }, 'Участники, которые видят блок'),
        h('label', { className: 'kms-access__check' }, h('input', { type: 'radio', name: id + '-m', defaultChecked: !props.restricted }), h('span', null, 'Все, кто видит страницу')),
        h('label', { className: 'kms-access__check' }, h('input', { type: 'radio', name: id + '-m', defaultChecked: !!props.restricted }), h('span', null, 'Только выбранные участники')),
        h('ul', { className: 'kms-access__sub' }, (props.members || []).map(function (m, i) {
          return h('li', { key: i }, h('label', { className: cx('kms-access__check', m.noAccess && 'kms-access__check--off') },
            h('input', { type: 'checkbox', defaultChecked: m.checked, disabled: m.you || m.noAccess }),
            h(Avatar, { initial: m.name.charAt(0), size: 22, tone: m.you ? 'amber' : 'navy' }),
            h('span', { className: 'kms-access__who' }, h('span', null, m.name, m.you ? ' (' + (m.youNote || 'вы') + ')' : ''),
              m.noAccess ? h('span', { className: 'kms-access__hint' }, 'Нет доступа к странице') : null)));
        }))),
      h('p', { className: 'kms-access__note', style: { margin: 0 } }, props.note || 'Остальные не увидят блок и не узнают о нём: ни на странице, ни в поиске, ни в экспорте. Владелец пространства видит все блоки.'));
  }

  // The phone top bar (ADR 0053). With `title` it is a nested screen: back, title, up to two actions and «Ещё».
  // Without it, it is the root bar: the sidebar drawer, the workspace name and search.
  function MobileBar(props) {
    function btn(icon, label, extra) {
      var href = extra && extra.href;
      return h(href ? 'a' : 'button', Object.assign({ type: href ? undefined : 'button', className: 'kms-mobilebar__btn',
        'aria-label': label, title: label }, extra), h(Icon, { name: icon, size: 22 }));
    }
    if (props.title) {
      var back = props.back === false ? null : props.backHref
        ? h('a', { className: 'kms-mobilebar__btn', href: props.backHref, 'aria-label': props.backLabel || 'Назад', title: props.backLabel || 'Назад' }, h(Icon, { name: props.backIcon || 'chevronLeft', size: 22 }))
        : btn(props.backIcon || 'chevronLeft', props.backLabel || 'Назад');
      return h('header', { className: cx('kms-mobilebar', 'kms-mobilebar--nested', props.light && 'kms-mobilebar--light') },
        back,
        h('span', { className: 'kms-mobilebar__heading' },
          h(props.titleHeading ? 'h1' : 'span', { className: 'kms-mobilebar__title' }, props.title),
          props.subtitle ? h('span', { className: 'kms-mobilebar__subtitle' }, props.subtitle) : null),
        (props.actions || []).slice(0, 2).map(function (a, i) {
          var extra = { key: i, href: a.href, 'aria-pressed': a.pressed === undefined ? undefined : String(!!a.pressed),
            'aria-haspopup': a.popup ? 'dialog' : undefined, 'aria-expanded': a.expanded === undefined ? undefined : String(!!a.expanded) };
          return a.text ? h(a.href ? 'a' : 'button', Object.assign({ type: a.href ? undefined : 'button', className: 'kms-mobilebar__text' }, extra), a.label)
            : btn(a.icon, a.label, extra);
        }),
        props.more === false ? null : btn('dots', props.moreLabel || 'Ещё', { 'aria-haspopup': 'menu', 'aria-expanded': props.moreOpen ? 'true' : 'false' }));
    }
    return h('header', { className: 'kms-mobilebar' },
      btn('menu', 'Открыть боковую панель', { href: props.drawerHref, 'aria-expanded': props.drawerOpen ? 'true' : 'false', 'aria-haspopup': 'dialog' }),
      props.switcher
        ? h('button', { type: 'button', className: 'kms-mobilebar__heading kms-mobilebar__switcher', 'aria-haspopup': 'dialog', 'aria-expanded': props.switcherOpen ? 'true' : 'false' },
            h('span', { className: 'kms-mobilebar__title' }, props.workspace, h('span', { className: 'kms-vh' }, ' (сменить пространство)')),
            h(Icon, { name: props.switcherOpen ? 'chevronUp' : 'chevronDown', size: 18, strokeWidth: 1.8 }))
        : h('span', { className: 'kms-mobilebar__heading' }, h('span', { className: 'kms-mobilebar__title' }, props.workspace)),
      props.search === false ? null : btn('search', 'Поиск в пространстве'));
  }

  // Split children into those of the given component type and the rest (artboards cannot pass markup in props).
  function takeSlot(children, type) {
    var slot = [], rest = [];
    // A canvas runtime may wrap each component (an error boundary), so look one level in as well.
    function is(c) {
      if (!c || !c.type) return false;
      if (c.type === type) return true;
      var inner = c.props && c.props.children;
      if (Array.isArray(inner)) inner = inner.length === 1 ? inner[0] : null;
      return !!(inner && inner.type === type);
    }
    React.Children.toArray(children).forEach(function (c) { (is(c) ? slot : rest).push(c); });
    return { slot: slot, rest: rest };
  }

  // The action row of a BottomSheet. Pass it as the sheet's last child.
  function SheetActions(props) {
    return h('div', { className: cx('kms-sheet__actions', props.stack && 'kms-sheet__actions--stack') }, props.children);
  }

  // The sidebar as a left drawer on a phone (ADR 0053). Children are NavGroup and NavItem, as in Sidebar.
  function MobileDrawer(props) {
    var parts = takeSlot(props.children, SidebarFooter);
    var footer = props.footer || (parts.slot.length ? parts.slot : null);
    var panel = h('nav', { className: 'kms-mobiledrawer__panel', 'aria-label': props.label || 'Навигация по пространству' },
      h('div', { className: 'kms-mobiledrawer__head' },
        h('span', { className: 'kms-sidebar__product' }, props.product || 'KMS'),
        h('span', { className: 'kms-mobiledrawer__tools' },
          props.create === false ? null : h('button', { type: 'button', className: 'kms-mobilebar__btn', 'aria-label': props.createLabel || 'Создать', title: props.createLabel || 'Создать' }, h(Icon, { name: 'plus', size: 22 })),
          h(props.closeHref ? 'a' : 'button', { href: props.closeHref, type: props.closeHref ? undefined : 'button',
            className: 'kms-mobilebar__btn', 'aria-label': 'Закрыть боковую панель', title: 'Закрыть' }, h(Icon, { name: 'close', size: 22 })))),
      props.header ? h('div', { className: 'kms-mobiledrawer__header' }, props.header) : null,
      h('div', { className: 'kms-mobiledrawer__scroll' }, parts.rest),
      footer ? h('div', { className: 'kms-mobiledrawer__footer' }, footer) : null);
    return h('div', { className: 'kms-mobiledrawer', role: 'dialog', 'aria-modal': props.modal === false ? undefined : 'true', 'aria-label': props.label || 'Навигация по пространству', style: props.contained === false ? { position: 'fixed' } : undefined },
      panel,
      h('div', { className: 'kms-mobiledrawer__scrim', 'aria-hidden': 'true' }));
  }

  // A bottom sheet for menus, pickers, panels and short dialogs on a phone (ADR 0053).
  function BottomSheet(props) {
    var id = React.useId ? React.useId() : 'kms-bs';
    var parts = takeSlot(props.children, SheetActions);
    var sheet = h('section', { role: props.role || 'dialog', 'aria-modal': props.modal === false ? undefined : 'true', 'aria-labelledby': props.title ? id + '-t' : undefined, 'aria-label': props.title ? undefined : props.label,
      className: cx('kms-sheet', props.full && 'kms-sheet--full', props.flush && 'kms-sheet--flush'), style: props.style },
      h('span', { className: 'kms-sheet__grabber', 'aria-hidden': 'true' }),
      props.title ? h('div', { className: 'kms-sheet__head' },
        props.backLabel ? h(props.backHref ? 'a' : 'button', { type: props.backHref ? undefined : 'button', href: props.backHref, className: 'kms-mobilebar__btn kms-sheet__back', 'aria-label': props.backLabel, title: props.backLabel }, h(Icon, { name: 'chevronLeft', size: 22 })) : null,
        h('div', { className: 'kms-sheet__titles' },
          h('h2', { id: id + '-t', className: 'kms-sheet__title' }, props.title),
          props.description ? h('p', { className: 'kms-sheet__desc' }, renderParts(props.description)) : null),
        props.closable === false ? null : h(props.closeHref ? 'a' : 'button', { type: props.closeHref ? undefined : 'button', href: props.closeHref, className: 'kms-mobilebar__btn kms-sheet__close', 'aria-label': props.closeLabel || 'Закрыть', title: props.closeLabel || 'Закрыть' }, h(Icon, { name: 'close', size: 22 }))) : null,
      h('div', { className: 'kms-sheet__body' }, parts.rest),
      parts.slot,
      props.actions ? h('div', { className: cx('kms-sheet__actions', props.stackActions && 'kms-sheet__actions--stack') }, props.actions) : null);
    if (props.scrim === false) return sheet;
    return h('div', { className: 'kms-sheet-layer', style: props.contained === false ? { position: 'fixed' } : undefined },
      h('div', { className: 'kms-sheet-layer__scrim', 'aria-hidden': 'true' }), sheet);
  }

  // A list of actions inside a BottomSheet: rows of at least 52 px with an icon, a label and an optional hint.
  function SheetMenu(props) {
    // A menu with no icons at all (a list of values) drops the icon column.
    var plain = !(props.items || []).some(function (it) { return it.icon; });
    return h('ul', { className: cx('kms-sheetmenu', plain && 'kms-sheetmenu--plain'), role: 'menu', 'aria-label': props.label },
      (props.items || []).map(function (it, i) {
        if (it.separator) return h('li', { key: i, role: 'separator', className: 'kms-sheetmenu__sep' });
        if (it.heading) return h('li', { key: i, role: 'presentation', className: 'kms-sheetmenu__heading' }, it.heading);
        return h('li', { key: i, role: 'none' },
          h(it.href ? 'a' : 'button', { type: it.href ? undefined : 'button', href: it.href, role: it.checked === undefined ? 'menuitem' : 'menuitemradio', 'aria-checked': it.checked === undefined ? undefined : String(!!it.checked),
            'aria-disabled': it.unavailable ? 'true' : undefined, className: cx('kms-sheetmenu__item', it.danger && 'kms-sheetmenu__item--danger', it.unavailable && 'kms-sheetmenu__item--unavailable') },
            it.icon ? h(Icon, { name: it.icon, size: 20 }) : plain ? null : h('span', { 'aria-hidden': 'true' }),
            h('span', { className: 'kms-sheetmenu__text' },
              h('span', { className: 'kms-sheetmenu__label' }, it.label),
              it.hint ? h('span', { className: 'kms-sheetmenu__hint' }, it.hint) : null),
            it.checked ? h(Icon, { name: 'check', size: 18 }) : it.chevron ? h(Icon, { name: 'chevronRight', size: 18 }) : it.meta ? h('span', { className: 'kms-sheetmenu__meta' }, it.meta) : h('span', null)));
      }));
  }

  // The page editing bar above the phone keyboard (ADR 0053). It replaces the hover handles of Block.
  function KeyboardBar(props) {
    var items = props.items || [
      { icon: 'plus', label: 'Вставить блок' },
      { icon: 'text', label: 'Преобразовать блок' },
      { icon: 'link', label: 'Ссылка' },
      { icon: 'lock', label: 'Доступ к блоку' },
      { icon: 'dots', label: 'Действия с блоком' }
    ];
    return h('div', { className: 'kms-kbdbar', style: props.contained === false ? { position: 'fixed' } : undefined },
      h('div', { role: 'toolbar', 'aria-label': props.label || 'Редактирование блока', className: 'kms-kbdbar__bar' },
        items.map(function (it, i) {
          return h('button', { key: i, type: 'button', className: 'kms-kbdbar__btn', 'aria-label': it.label, title: it.label, 'aria-pressed': it.pressed === undefined ? undefined : String(!!it.pressed), 'aria-haspopup': it.popup ? 'dialog' : undefined }, h(Icon, { name: it.icon, size: 22 }));
        }),
        h('span', { className: 'kms-kbdbar__spacer' }),
        h('button', { type: 'button', className: 'kms-kbdbar__done' }, props.doneLabel || 'Готово')),
      props.keyboard === false ? null : h('div', { className: 'kms-kbdbar__keyboard', 'aria-hidden': 'true' },
        ['йцукенгшщзх', 'фывапролджэ', 'ячсмитьбю'].map(function (row, r) {
          return h('div', { key: r, className: 'kms-kbdbar__row' }, row.split('').map(function (k, i) { return h('span', { key: i, className: 'kms-kbdbar__key' }, k); }));
        }),
        h('div', { className: 'kms-kbdbar__row' },
          h('span', { className: 'kms-kbdbar__key kms-kbdbar__key--wide' }, '123'),
          h('span', { className: 'kms-kbdbar__key kms-kbdbar__key--space' }, 'пробел'),
          h('span', { className: 'kms-kbdbar__key kms-kbdbar__key--wide' }, '↵'))));
  }

  // ---- Sign-in and invitation (screen 13) ----

  function GoogleButton(props) {
    var pending = props.state === 'pending';
    // Pending keeps the button focusable (aria-disabled) so focus is not lost, and announces the state.
    return h(Fragment, null,
      h('button', { type: 'button', className: 'kms-btn kms-btn--secondary kms-btn--lg kms-google', disabled: props.disabled, 'aria-disabled': pending ? 'true' : undefined, 'aria-busy': pending ? 'true' : undefined, onClick: pending ? undefined : props.onClick },
        h(Icon, { name: pending ? 'refresh' : 'google', size: 20, strokeWidth: 2 }),
        pending ? (props.pendingLabel || 'Открыто окно Google…') : (props.children || 'Войти через Google')),
      h('span', { role: 'status', className: 'kms-vh' }, pending ? 'Открыто окно входа Google. Завершите вход в нём.' : ''));
  }

  // A centered card for screens outside a workspace: sign-in, an invitation, lost access.
  function AuthCard(props) {
    var id = React.useId ? React.useId() : 'kms-auth';
    var tone = props.tone || 'default';
    return h('div', { className: 'kms-auth' },
      props.brand === false ? null : h('p', { className: 'kms-auth__brand' }, h('span', { className: 'kms-auth__mark', 'aria-hidden': 'true' }, 'K'), 'KMS'),
      h('section', { className: cx('kms-auth__card', 'kms-auth__card--' + tone), 'aria-labelledby': id },
        props.icon ? h(Icon, { name: props.icon, size: 26, strokeWidth: 1.5, className: 'kms-auth__icon' }) : null,
        h('h1', { id: id, className: 'kms-auth__title' }, props.title),
        props.description ? h('p', { className: 'kms-auth__desc' }, renderParts(props.description)) : null,
        props.details ? h('dl', { className: 'kms-auth__details' }, props.details.map(function (d, i) {
          return h(Fragment, { key: i }, h('dt', null, d.label), h('dd', null, d.person ? h(Person, { name: d.value, size: 22 }) : d.value));
        })) : null,
        props.account ? h('div', { className: 'kms-auth__account' },
          h(Avatar, { initial: (props.account.name || '?').charAt(0), size: 32, tone: 'amber' }),
          h('span', { className: 'kms-auth__who' }, h('span', { className: 'kms-auth__name' }, props.account.name), h('span', { className: 'kms-auth__email' }, props.account.email)),
          props.account.switchLabel === false ? null : h(Button, { variant: 'text' }, props.account.switchLabel || 'Сменить аккаунт')) : null,
        props.notice || null,
        props.children ? h('div', { className: 'kms-auth__actions' }, props.children) : null,
        props.foot ? h('p', { className: 'kms-auth__foot' }, renderParts(props.foot)) : null),
      props.after || null);
  }

  function WorkspaceList(props) {
    var id = React.useId ? React.useId() : 'kms-wl';
    return h('section', { className: 'kms-wslist', 'aria-labelledby': id },
      h('h2', { id: id, className: 'kms-wslist__title' }, props.title || 'Ваши пространства'),
      (props.items || []).length ? h('ul', null, props.items.map(function (w, i) {
        return h('li', { key: i }, h('a', { href: w.href || '#', className: 'kms-wslist__item' },
          h('span', { className: 'kms-wslist__tile', 'aria-hidden': 'true' }, (w.name || '?').charAt(0)),
          h('span', { className: 'kms-wslist__text' }, h('span', { className: 'kms-wslist__name' }, w.name), w.meta ? h('span', { className: 'kms-wslist__meta' }, w.meta) : null),
          h(Icon, { name: 'chevronRight', size: 16, strokeWidth: 1.8 })));
      })) : h('p', { className: 'kms-note' }, props.emptyText || 'Других пространств у вас нет.'),
      props.create === false ? null : h(Button, { variant: 'secondary', size: 'sm', icon: 'plus' }, props.createLabel || 'Создать пространство'));
  }

  // ---- File library (screen 5) ----

  // Text recognition (OCR) for documents and images, transcription for audio. Never color alone: each state has an icon and words.
  var FILE_STATES = {
    done: { icon: 'check', tone: 'success', text: 'Текст распознан' },
    textLayer: { icon: 'text', tone: 'neutral', text: 'Есть текстовый слой' },
    progress: { icon: 'refresh', tone: 'info', text: 'Распознаётся' },
    queued: { icon: 'clock', tone: 'neutral', text: 'В очереди' },
    error: { icon: 'warning', tone: 'danger', text: 'Не распознано' },
    none: { icon: null, tone: 'muted', text: 'Без текста' },
    transcribed: { icon: 'check', tone: 'success', text: 'Транскрипт готов' },
    transcribing: { icon: 'refresh', tone: 'info', text: 'Распознаётся' },
    waiting: { icon: 'clock', tone: 'neutral', text: 'Ждёт помощник' },
    notStarted: { icon: 'audio', tone: 'neutral', text: 'Не обработана' },
    audioError: { icon: 'warning', tone: 'danger', text: 'Ошибка распознавания' }
  };

  function FileState(props) {
    var s = FILE_STATES[props.state] || FILE_STATES.none;
    var text = props.text || s.text;
    if (props.progress !== undefined && (props.state === 'progress' || props.state === 'transcribing')) text += ' · ' + props.progress + '%';
    if (s.tone === 'muted') return h('span', { className: 'kms-table__muted' }, text);
    return h('span', { className: cx('kms-filestate', 'kms-select', 'kms-select--' + s.tone) },
      s.icon ? h(Icon, { name: s.icon, size: 13, strokeWidth: 2 }) : null, text);
  }

  function FileAccess(props) {
    var restricted = !!props.restricted;
    return h('span', { className: cx('kms-fileaccess', restricted && 'kms-fileaccess--restricted') },
      h(Icon, { name: restricted ? 'lock' : 'users', size: 14, strokeWidth: 1.8 }), props.label);
  }

  function PhoneFileList(props) {
    var rows = props.rows || [];
    return h('div', { className: 'kms-files kms-files--phone' },
      h('ul', { className: 'kms-filelist', 'aria-label': props.caption || 'Файлы' }, rows.map(function (r, i) {
        return h('li', { key: i },
          h('a', { href: r.href || '#', className: 'kms-filelist__name', 'aria-current': r.selected ? 'true' : undefined },
            h(Icon, { name: r.icon || 'pdf', size: 20, strokeWidth: 1.5, color: 'var(--navy)' }),
            h('span', { className: 'kms-files__label' }, r.name, r.kind ? h('span', { className: 'kms-files__kind' }, r.kind) : null),
            h(Icon, { name: 'chevronRight', size: 18, strokeWidth: 1.5 }),
            r.state || r.access ? h('span', { className: 'kms-filelist__meta' },
              r.state ? h(FileState, r.state) : null, r.access ? h(FileAccess, r.access) : null) : null));
      })),
      props.footer === false ? null : h('p', { className: 'kms-filelist__count' },
        props.footer || ('Файлов ' + (props.count !== undefined ? props.count : rows.length))));
  }

  function FileTable(props) {
    if (props.layout === 'phone') return h(PhoneFileList, props);
    var rows = props.rows || [];
    var compact = !!props.compact;
    return h('div', { className: 'kms-tablewrap kms-files' },
      h('table', { className: cx('kms-table', 'kms-files__table', compact && 'kms-files__table--compact') },
        h('caption', { className: 'kms-vh' }, props.caption || 'Файлы'),
        h('thead', null, h('tr', null,
          (compact ? ['Название', 'Текст', 'Доступ', 'Связанные страницы'] : ['Название', 'Текст', 'Доступ', 'Связанные страницы', 'Размер', 'Изменён']).map(function (c, i) {
            return h('th', { key: i, scope: 'col', className: i >= 4 ? 'kms-files__num' : undefined }, c);
          }))),
        h('tbody', null, rows.map(function (r, i) {
          var links = r.links || [];
          return h('tr', { key: i, className: cx(r.selected && 'kms-files__row--selected') },
            h('td', null, h('a', { href: r.href || '#', className: 'kms-table__title kms-files__name', 'aria-current': r.selected ? 'true' : undefined },
              h(Icon, { name: r.icon || 'pdf', size: 18, color: 'var(--navy)', strokeWidth: 1.5 }),
              h('span', { className: 'kms-files__label' }, r.name, r.kind ? h('span', { className: 'kms-files__kind' }, r.kind) : null))),
            h('td', null, r.state ? h(FileState, r.state) : h('span', { className: 'kms-table__muted' }, '—')),
            h('td', null, r.access ? h(FileAccess, r.access) : null),
            h('td', null, links.length ? h('span', { className: 'kms-files__links' }, h(RelationChip, { href: links[0].href }, links[0].text),
              links.length > 1 ? h('span', { className: 'kms-table__muted', title: links.slice(1).map(function (link) { return link.text; }).join(', ') }, '+' + (links.length - 1)) : null) : h('span', { className: 'kms-table__muted' }, '—')),
            compact ? null : h('td', { className: 'kms-files__num' }, r.size || '—'),
            compact ? null : h('td', { className: 'kms-files__num kms-table__muted' }, r.updated || '—'));
        })),
        props.footer === false ? null : h('tfoot', null, h('tr', null,
          h('td', { colSpan: compact ? 4 : 6, className: 'kms-table__count' }, props.footer || ('Файлов ' + (props.count !== undefined ? props.count : rows.length)))))));
  }

  function PeekSection(props) {
    var id = React.useId ? React.useId() : 'kms-ps';
    return h('section', { className: 'kms-peek__section', 'aria-labelledby': id },
      h('h3', { id: id, className: 'kms-peek__heading' }, props.title), props.children);
  }

  // The side panel of a file: what it is, its text, where it is linked, who can open it.
  function FilePeek(props) {
    var id = React.useId ? React.useId() : 'kms-fp';
    var editorState = React.useState(!!props.accessOpen);
    var links = props.links || [];
    var phone = props.layout === 'phone';
    return h(phone ? 'section' : 'aside', { className: cx('kms-peek', phone && 'kms-peek--phone'), 'aria-labelledby': id, style: props.style },
      h('div', { className: 'kms-peek__head' },
        h(Icon, { name: props.icon || 'pdf', size: 24, strokeWidth: 1.5, color: 'var(--navy)' }),
        h('div', { className: 'kms-peek__titles' },
          h(phone ? 'h1' : 'h2', { id: id, className: 'kms-peek__title' }, props.name),
          props.meta ? h('p', { className: 'kms-peek__meta' }, renderSubtitle(props.meta)) : null),
        phone ? null : h(Button, { variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Закрыть панель файла' })),
      h('div', { className: 'kms-peek__actions' },
        props.canOpen === false ? null : h(Button, { size: 'sm', href: props.href || '#' }, props.openLabel || 'Открыть'),
        h(Button, { variant: 'secondary', size: 'sm', icon: 'download' }, 'Скачать'),
        phone && props.canEdit === false ? null : h(Button, { href: props.menuHref, variant: 'ghost', icon: 'dots', iconOnly: true, hasPopup: 'menu', ariaLabel: 'Действия с файлом' })),
      props.text ? h(PeekSection, { title: props.text.title || 'Текст для поиска' },
        h('div', { className: 'kms-peek__state', role: props.text.state === 'error' || props.text.state === 'progress' ? 'status' : undefined },
          h(FileState, { state: props.text.state, progress: props.text.progress, text: props.text.label }),
          props.text.description ? h('p', { className: 'kms-peek__desc' }, renderParts(props.text.description)) : null,
          props.text.progress !== undefined ? h('span', { className: 'kms-attach__bar', 'aria-hidden': 'true' }, h('span', { style: { width: props.text.progress + '%' } })) : null,
          props.text.actions || props.text.buttons ? h('div', { className: 'kms-actions' }, props.text.actions,
            (props.text.buttons || []).map(function (b, i) { return h(Button, { key: i, href: b.href, variant: b.variant || 'secondary', size: 'sm', icon: b.icon }, b.label); })) : null)) : null,
      h(PeekSection, { title: 'Связанные страницы' },
        links.length ? h('ul', { className: 'kms-peek__links' }, links.map(function (l, i) {
          return h('li', { key: i }, h('a', { href: l.href || '#', className: 'kms-pagelink' }, h(Icon, { name: l.icon || 'page', size: 15, strokeWidth: 1.6 }), l.text),
            l.context ? h('span', { className: 'kms-backlinks__ctx' }, ' — ', l.context) : null);
        })) : h('p', { className: 'kms-note' }, props.linksEmpty || 'Файл пока не привязан ни к одной странице.'),
        props.canEdit === false ? null : h(Button, { href: props.linkHref, variant: 'text', icon: 'link' }, 'Привязать к странице')),
      props.access ? h(PeekSection, { title: 'Доступ' },
        !phone && props.accessEditor && props.canEdit !== false ? h(Fragment, null,
          !editorState[0] ? h('p', { className: 'kms-peek__access' }, h(FileAccess, props.access)) : null,
          !editorState[0] && props.access.description ? h('p', { className: 'kms-peek__desc' }, props.access.description) : null,
          h(Button, { variant: 'text', size: 'sm', icon: 'users', expanded: editorState[0], controls: id + '-access',
            onClick: function () { editorState[1](!editorState[0]); } },
          editorState[0] ? 'Свернуть настройки доступа' : 'Изменить доступ'),
          h('div', { id: id + '-access', className: 'kms-peek__access-editor', hidden: !editorState[0] },
            editorState[0] ? h(AccessPanel, Object.assign({}, props.accessEditor, { layout: 'inline' })) : null))
          : h(Fragment, null,
            h('p', { className: 'kms-peek__access' }, h(FileAccess, props.access)),
            props.access.description ? h('p', { className: 'kms-peek__desc' }, props.access.description) : null,
            props.canEdit === false ? null : h(Button, { variant: 'secondary', size: 'sm', href: props.accessHref, icon: 'users', hasPopup: phone ? 'dialog' : undefined, expanded: props.accessHref ? !!props.accessOpen : undefined }, 'Изменить доступ'))) : null,
      props.children || null);
  }

  function Dropzone(props) {
    return h('div', { className: cx('kms-dropzone', props.active && 'kms-dropzone--active'), style: props.style },
      h(Icon, { name: 'upload', size: 28, strokeWidth: 1.5 }),
      h('p', { className: 'kms-dropzone__title' }, props.title || 'Отпустите, чтобы загрузить'),
      props.hint ? h('p', { className: 'kms-dropzone__hint' }, props.hint) : null);
  }

  function UploadQueue(props) {
    var id = React.useId ? React.useId() : 'kms-uq';
    var items = props.items || [];
    var n = { done: 0, uploading: 0, error: 0 };
    items.forEach(function (it) { n[it.state] = (n[it.state] || 0) + 1; });
    var parts = [];
    if (n.done) parts.push(n.done + ' ' + plural(n.done, 'загружен', 'загружено', 'загружено'));
    if (n.uploading) parts.push(n.uploading + ' ' + plural(n.uploading, 'загружается', 'загружаются', 'загружаются'));
    if (n.error) parts.push(n.error + ' с ошибкой');
    var summary = parts.join(', ');
    return h('section', { className: 'kms-uploads', 'aria-labelledby': id, style: props.style },
      h('div', { className: 'kms-uploads__head' },
        h('h2', { id: id, className: 'kms-uploads__title' }, props.title || 'Загрузки', summary ? h('span', { className: 'kms-uploads__summary', role: 'status' }, summary) : null),
        h(Button, { variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Скрыть загрузки', href: props.closeHref })),
      h('ul', { className: 'kms-uploads__list' }, items.map(function (it, i) {
        var err = it.state === 'error', up = it.state === 'uploading';
        return h('li', { key: i, className: cx('kms-uploads__row', err && 'kms-uploads__row--error') },
          h(Icon, { name: err ? 'warning' : it.state === 'done' ? 'check' : (it.icon || 'pdf'), size: 18, strokeWidth: 1.6, className: 'kms-uploads__icon' }),
          h('span', { className: 'kms-uploads__text' },
            h('span', { className: 'kms-uploads__name' }, it.name),
            h('span', { className: 'kms-uploads__meta' }, up ? 'Загружается… ' + (it.progress || 0) + '%' : err ? it.error : (it.meta || 'Загружен')),
            up ? h('span', { className: 'kms-attach__bar', 'aria-hidden': 'true' }, h('span', { style: { width: (it.progress || 0) + '%' } })) : null),
          err ? h(Button, { variant: 'text', ariaLabel: (it.actionLabel || 'Убрать') + ' «' + it.name + '»' }, it.actionLabel || 'Убрать') : null);
      })));
  }

  // Picks a page to link a file to. Pages the member cannot edit are listed disabled with the reason.
  function PagePicker(props) {
    var id = React.useId ? React.useId() : 'kms-pp';
    var items = props.items || [];
    var phone = props.layout === 'phone';
    var focused = props.focused === undefined ? (phone ? -1 : 0) : props.focused;
    return h('div', { className: cx('kms-menu kms-picker', phone && 'kms-menu--sheet'), style: props.style },
      h('label', { htmlFor: id, className: 'kms-picker__label' }, props.label || 'Привязать к странице'),
      h('input', { id: id, className: 'kms-access__input', role: 'combobox', 'aria-expanded': 'true', 'aria-controls': items.length ? id + '-l' : undefined, 'aria-activedescendant': items[focused] ? id + '-o' + focused : undefined,
        defaultValue: props.query, placeholder: props.placeholder || 'Название страницы' }),
      items.length ? h('ul', { id: id + '-l', role: 'listbox', 'aria-label': props.resultsLabel || 'Страницы', className: 'kms-picker__list' }, items.map(function (it, i) {
        var href = phone && !it.disabled ? it.href : undefined;
        var content = [
          h(Icon, { key: 'icon', name: it.icon || 'page', size: 18, color: it.disabled ? 'var(--ink-muted)' : 'var(--navy)', strokeWidth: 1.5 }),
          h('span', { key: 'label' }, h('span', { className: 'kms-menuitem__title' }, it.title),
            it.path || it.note ? h('span', { className: 'kms-menuitem__hint' }, it.note || it.path) : null)];
        var option = { id: id + '-o' + i, role: 'option', 'aria-selected': String(i === focused), 'aria-disabled': it.disabled ? 'true' : undefined,
          className: cx('kms-menuitem', it.disabled && 'kms-picker__off'), 'data-focused': i === focused ? 'true' : undefined };
        return href ? h('li', { key: i, role: 'presentation' }, h('a', Object.assign({ href: href }, option), content))
          : h('li', Object.assign({ key: i }, option), content);
      })) : h('p', { className: 'kms-note', style: { padding: '8px 4px' } }, props.emptyText || 'Нет страниц с таким названием.'),
      props.note ? h('p', { className: 'kms-menu__foot' }, props.note) : null);
  }

  // ---- Audio processing and the local helper (screen 10, ADR 0030) ----

  // A dialog that can sit on an artboard: modal={false} keeps the canvas from dropping it.
  function Dialog(props) {
    var id = React.useId ? React.useId() : 'kms-dl';
    var box = h('div', { role: 'dialog', 'aria-modal': props.modal === false ? undefined : 'true', 'aria-labelledby': id + '-t', className: cx('kms-dialog', 'kms-dialog--wide'), style: Object.assign({ width: props.width ? 'min(100%, ' + props.width + 'px)' : undefined }, props.style) },
      h('div', { className: 'kms-dialog__head' },
        h('h2', { id: id + '-t', className: 'kms-dialog__title' }, props.title),
        props.closable === false ? null : h(Button, { variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Закрыть' })),
      props.description ? h('p', { className: 'kms-dialog__desc' }, renderParts(props.description)) : null,
      props.children,
      props.actions ? h('div', { className: 'kms-dialog__actions' }, props.actions) : null);
    if (props.scrim === false) return box;
    return h('div', { className: cx('kms-scrim', props.placement === 'top' && 'kms-scrim--top'), style: props.contained ? { position: 'absolute' } : undefined }, box);
  }

  var STATUS_DOTS = { online: 'kms-dot--online', offline: 'kms-dot--offline', busy: 'kms-dot--busy' };

  function DeviceStatus(props) {
    return h('span', { className: 'kms-devstatus' }, h('span', { className: cx('kms-dot', STATUS_DOTS[props.status] || 'kms-dot--offline'), 'aria-hidden': 'true' }), props.children);
  }

  function ModeChoice(props) {
    var id = React.useId ? React.useId() : 'kms-mc';
    var value = props.value;
    // The label is stretched over the card so the whole card selects the option; an action button sits above it.
    return h('fieldset', { className: 'kms-modes' },
      h('legend', { className: 'kms-modes__legend' }, props.legend || 'Где распознать'),
      (props.options || []).map(function (o) {
        var on = o.value === value;
        var inputId = id + '-' + o.value;
        var action = o.action || (o.actionLabel ? h(Button, { variant: 'secondary', size: 'sm', icon: o.actionIcon }, o.actionLabel) : null);
        return h('div', { key: o.value, className: cx('kms-mode', on && 'kms-mode--on', o.disabled && 'kms-mode--off') },
          h('input', { type: 'radio', id: inputId, name: id, value: o.value, defaultChecked: on, disabled: o.disabled, 'aria-describedby': inputId + '-d' }),
          h(Icon, { name: o.icon || 'monitor', size: 22, strokeWidth: 1.5, className: 'kms-mode__icon' }),
          h('span', { className: 'kms-mode__text' },
            h('label', { htmlFor: inputId, className: 'kms-mode__title' }, o.title),
            h('span', { id: inputId + '-d', className: 'kms-mode__about' },
              o.description ? h('span', { className: 'kms-mode__desc' }, o.description) : null,
              o.status ? h(DeviceStatus, { status: o.status.status }, o.status.text) : null,
              o.reason ? h('span', { className: 'kms-mode__reason' }, renderParts(o.reason)) : null)),
          action ? h('span', { className: 'kms-mode__action' }, action) : null);
      }));
  }

  // The one-time code that connects the local helper to the account (ADR 0030).
  function PairingCode(props) {
    var state = props.state || 'waiting';
    var steps = props.steps || [
      ['Скачайте и установите помощник распознавания: ', { link: 'для Windows', href: '#' }, ' · ', { link: 'для macOS', href: '#' }, '.'],
      'Запустите его и введите код ниже.',
      'Готово: дальше KMS отправляет записи помощнику без кода.'
    ];
    if (state === 'paired') {
      return h('div', { className: 'kms-pairing kms-pairing--paired', role: 'status' },
        h(Icon, { name: 'check', size: 22, strokeWidth: 2, className: 'kms-pairing__ok' }),
        h('div', null, h('p', { className: 'kms-pairing__title' }, 'Помощник подключён: ', props.device),
          h('p', { className: 'kms-peek__desc' }, props.pairedNote || 'Теперь KMS отправляет ему записи сам. Отключить помощник можно в Настройках KMS › Локальный помощник.')));
    }
    var expired = state === 'expired';
    return h('div', { className: 'kms-pairing' },
      h('ol', { className: 'kms-pairing__steps' }, steps.map(function (s, i) { return h('li', { key: i }, renderParts(s)); })),
      h('div', { className: cx('kms-pairing__codebox', expired && 'kms-pairing__codebox--expired') },
        h('span', { className: 'kms-pairing__label' }, 'Код подключения'),
        h('span', { className: 'kms-pairing__code', 'aria-hidden': 'true' }, props.code),
        h('span', { className: 'kms-vh' }, expired ? 'Код истёк' : String(props.code || '').split('').join(' ')),
        expired ? null : h(Button, { variant: 'secondary', size: 'sm', icon: 'copy' }, props.copied ? 'Скопировано' : 'Скопировать')),
      h('p', { className: cx('kms-pairing__expiry', expired && 'kms-pairing__expiry--expired'), role: 'status' },
        h(Icon, { name: expired ? 'warning' : 'clock', size: 15, strokeWidth: 1.8 }),
        expired ? 'Код истёк. Получите новый: старый больше не подойдёт.' : (props.expiry || 'Одноразовый, действует 15 минут')),
      h('div', { className: 'kms-actions' },
        h(Button, { variant: expired ? 'primary' : 'text', icon: 'refresh', size: expired ? 'sm' : undefined }, 'Новый код'),
        expired ? null : h('span', { className: 'kms-note', role: 'status' }, h(Icon, { name: 'refresh', size: 15, strokeWidth: 1.8 }), props.waitingText || 'Ждём, когда вы введёте код в помощнике…')));
  }

  // A desktop window frame for the local helper (a separate small app, not a browser page).
  function HelperWindow(props) {
    var id = React.useId ? React.useId() : 'kms-hw';
    return h('section', { className: 'kms-hwin', 'aria-labelledby': id, style: props.style },
      h('div', { className: 'kms-hwin__bar' },
        h('span', { className: 'kms-auth__mark kms-hwin__mark', 'aria-hidden': 'true' }, 'K'),
        h('span', { id: id, className: 'kms-hwin__title' }, props.title || 'KMS · Помощник распознавания'),
        h('span', { className: 'kms-hwin__controls', 'aria-hidden': 'true' }, h('span', null), h('span', null))),
      h('div', { className: 'kms-hwin__body' }, props.children));
  }

  function CodeField(props) {
    var id = React.useId ? React.useId() : 'kms-cf';
    var err = !!props.error;
    return h('form', { className: 'kms-codefield', onSubmit: function (e) { e.preventDefault(); } },
      h('label', { htmlFor: id, className: 'kms-codefield__label' }, props.label || 'Код подключения из KMS'),
      h('div', { className: 'kms-codefield__row' },
        h('input', { id: id, className: cx('kms-codefield__input', err && 'kms-codefield__input--error'), defaultValue: props.value, placeholder: props.placeholder || '6 букв и цифр из KMS',
          autoComplete: 'off', spellCheck: false, 'aria-invalid': err ? 'true' : undefined, 'aria-describedby': id + '-m' }),
        h(Button, { type: 'submit' }, props.submitLabel || 'Подключить')),
      h('p', { id: id + '-m', className: cx('kms-codefield__msg', err && 'kms-codefield__msg--error'), role: err ? 'alert' : undefined },
        err ? h(Icon, { name: 'warning', size: 15, strokeWidth: 1.8 }) : null, renderParts(props.error || props.hint || 'Код показан в KMS: Настройки KMS › Локальный помощник.')));
  }

  function DeviceList(props) {
    var items = props.items || [];
    return h('ul', { className: 'kms-devices', 'aria-label': props.label || 'Подключённые помощники' }, items.map(function (d, i) {
      return h('li', { key: i, className: 'kms-devices__row' },
        h(Icon, { name: 'monitor', size: 22, strokeWidth: 1.5, color: 'var(--navy)' }),
        h('span', { className: 'kms-devices__text' },
          h('span', { className: 'kms-devices__name' }, d.name, d.current ? h('span', { className: 'kms-devices__current' }, ' · этот компьютер') : null),
          h('span', { className: 'kms-devices__meta' }, h(DeviceStatus, { status: d.status }, d.statusText), d.meta ? ' · ' + d.meta : null)),
        h(Button, { variant: 'secondary', size: 'sm', icon: 'unlink', ariaLabel: 'Отключить помощник «' + d.name + '»' }, 'Отключить'));
    }));
  }

  // Processing progress of one recording: where it runs, the stage, and the cause of a failure.
  var JOB_STEPS = { local: ['Передача помощнику', 'Распознавание речи', 'Транскрипт в KMS'], server: ['Загрузка на сервер', 'Распознавание речи', 'Транскрипт в KMS'] };

  function JobProgress(props) {
    var route = props.route || 'server';
    var steps = JOB_STEPS[route];
    var stage = props.stage || 'queued';
    var current = { queued: 0, waiting: 0, uploading: 0, recognizing: 1, done: 3, error: props.failedStep !== undefined ? props.failedStep : 1 }[stage];
    var err = stage === 'error';
    return h('section', { className: cx('kms-job', err && 'kms-job--error', stage === 'done' && 'kms-job--done'), 'aria-label': 'Распознавание записи' },
      h('div', { className: 'kms-job__head' },
        h(Icon, { name: route === 'local' ? 'monitor' : 'server', size: 20, strokeWidth: 1.5, color: 'var(--navy)' }),
        h('span', { className: 'kms-job__where' }, route === 'local' ? 'На этом компьютере · ' + (props.device || 'помощник') : 'На сервере KMS'),
        props.started ? h('span', { className: 'kms-job__time' }, props.started) : null),
      h('ol', { className: 'kms-job__steps' }, steps.map(function (s, i) {
        var st = i < current ? 'done' : i === current && stage !== 'done' ? (err ? 'error' : 'current') : 'todo';
        return h('li', { key: i, className: 'kms-job__step kms-job__step--' + st, 'aria-current': st === 'current' ? 'step' : undefined },
          h('span', { className: 'kms-job__mark', 'aria-hidden': 'true' }, st === 'done' ? h(Icon, { name: 'check', size: 13, strokeWidth: 2.4 }) : st === 'error' ? h(Icon, { name: 'close', size: 13, strokeWidth: 2.4 }) : null),
          h('span', null, s, h('span', { className: 'kms-vh' }, st === 'done' ? ' — готово' : st === 'current' ? ' — сейчас' : st === 'error' ? ' — ошибка' : '')));
      })),
      props.progress !== undefined && !err && stage !== 'done' ? h('span', { className: 'kms-job__bar', role: 'progressbar', 'aria-valuenow': props.progress, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': steps[current] },
        h('span', { style: { width: props.progress + '%' } })) : null,
      h('div', { className: 'kms-job__status', role: err ? 'alert' : 'status' },
        h('p', { className: 'kms-job__title' }, props.title),
        props.description ? h('p', { className: 'kms-job__desc' }, renderParts(props.description)) : null),
      props.children ? h('div', { className: 'kms-actions' }, props.children) : null);
  }

  // ---- Forms, import, PDF viewer, transcript (screens 2, 6, 11; ADR 0036) ----

  function optionOf(o) { return typeof o === 'string' ? { value: o, label: o } : o; }

  // A labelled form control with a hint or an error. The control keeps the label as its accessible name.
  function Field(props) {
    var id = React.useId ? React.useId() : 'kms-f';
    var kind = props.kind || 'text';
    var err = !!props.error;
    var msg = props.error || props.hint;
    var common = { id: id, className: cx('kms-field__control', 'kms-field__control--' + kind, err && 'kms-field__control--error', props.readOnly && 'kms-field__control--readonly'), defaultValue: props.value, onChange: props.onChange,
      disabled: props.disabled, autoFocus: props.autoFocus, readOnly: props.readOnly, 'aria-invalid': err ? 'true' : undefined, 'aria-describedby': msg ? id + '-m' : undefined, style: props.width ? { width: props.width } : undefined };
    if (kind === 'file') {
      var desc = [id + '-s', msg ? id + '-m' : null].filter(Boolean).join(' ');
      return h('div', { className: 'kms-field' },
        h('span', { className: 'kms-field__label', id: id + '-l' }, props.label),
        h('span', { className: 'kms-field__row' },
          h('input', { type: 'file', id: id, className: 'kms-vh', accept: props.accept, multiple: props.multiple, onChange: props.onChange, 'aria-labelledby': id + '-l ' + id + '-b', 'aria-describedby': desc, 'aria-invalid': err ? 'true' : undefined }),
          h('label', { htmlFor: id, id: id + '-b', className: 'kms-btn kms-btn--secondary kms-field__file' }, h(Icon, { name: 'upload', size: 16 }), props.buttonLabel || (props.multiple ? 'Выбрать файлы' : 'Выбрать файл')),
          h('span', { id: id + '-s', className: cx('kms-field__suffix', err && 'kms-field__msg--error') }, props.value || (props.multiple ? 'Файлы не выбраны' : 'Файл не выбран'))),
        msg ? h('p', { id: id + '-m', className: cx('kms-field__msg', err && 'kms-field__msg--error'), role: err ? 'alert' : undefined },
          err ? h(Icon, { name: 'warning', size: 15, strokeWidth: 1.8 }) : null, renderParts(msg)) : null);
    }
    var control = kind === 'select'
      ? h('select', common, (props.options || []).map(function (o) { o = optionOf(o); return h('option', { key: o.value, value: o.value }, o.label); }))
      : kind === 'textarea'
        ? h('textarea', Object.assign({ rows: props.rows || 3 }, common))
        : h('input', Object.assign({ type: kind === 'number' || kind === 'password' || kind === 'email' || kind === 'search' ? kind : 'text', autoComplete: props.autoComplete, inputMode: kind === 'number' ? 'numeric' : undefined, min: props.min, max: props.max, placeholder: props.placeholder }, common));
    return h('div', { className: cx('kms-field', props.inline && 'kms-field--inline') },
      h('label', { htmlFor: id, className: cx('kms-field__label', props.hideLabel && 'kms-vh') }, props.label),
      props.inline ? h('span', { className: 'kms-field__row' }, control, props.suffix ? h('span', { className: 'kms-field__suffix' }, props.suffix) : null) : control,
      msg ? h('p', { id: id + '-m', className: cx('kms-field__msg', err && 'kms-field__msg--error'), role: err ? 'alert' : undefined },
        err ? h(Icon, { name: 'warning', size: 15, strokeWidth: 1.8 }) : null, renderParts(msg)) : null);
  }

  var AUDIENCES = [
    { value: 'private', title: 'Только мне', description: 'Видите вы и владелец пространства.' },
    { value: 'group', title: 'Группе', description: 'Видят участники, у которых есть доступ к файлу.' }
  ];

  // Who sees a fragment comment: the author only or everyone with access to the file.
  function AudienceChoice(props) {
    var id = React.useId ? React.useId() : 'kms-ac';
    var value = props.value || 'private';
    return h('fieldset', { className: 'kms-audience' },
      h('legend', { className: 'kms-field__label' }, props.legend || 'Кому виден'),
      (props.options || AUDIENCES).map(function (o) {
        var inputId = id + '-' + o.value;
        return h('div', { key: o.value, className: cx('kms-audience__opt', o.value === value && 'kms-audience__opt--on') },
          h('input', { type: 'radio', id: inputId, name: id, value: o.value, defaultChecked: o.value === value, 'aria-describedby': inputId + '-d' }),
          h('label', { htmlFor: inputId, className: 'kms-audience__title' }, o.title),
          h('span', { id: inputId + '-d', className: 'kms-audience__desc' }, o.description));
      }));
  }

  // Wizard steps. Done steps show a check, the current one is marked for assistive technology.
  function Stepper(props) {
    var current = props.current || 0;
    return h('nav', { className: 'kms-stepper', 'aria-label': props.label || 'Шаги' },
      h('ol', null, (props.steps || []).map(function (s, i) {
        var st = i < current ? 'done' : i === current ? 'current' : 'todo';
        return h('li', { key: i, className: 'kms-stepper__step kms-stepper__step--' + st, 'aria-current': st === 'current' ? 'step' : undefined },
          h('span', { className: 'kms-stepper__mark', 'aria-hidden': 'true' }, st === 'done' ? h(Icon, { name: 'check', size: 13, strokeWidth: 2.4 }) : String(i + 1)),
          h('span', null, s, st === 'done' ? h('span', { className: 'kms-vh' }, ' — готово') : null));
      })));
  }

  function SkippedTable(props) {
    var items = props.items || [];
    if (!items.length) return null;
    return h('section', { className: 'kms-import__section' },
      h('h3', { className: 'kms-import__title' }, props.title || 'Не будут перенесены'),
      props.description ? h('p', { className: 'kms-import__desc' }, props.description) : null,
      h('table', { className: 'kms-import__table kms-import__table--skip' },
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Объект в Notion'), h('th', { scope: 'col' }, 'Причина'))),
        h('tbody', null, items.map(function (s, i) {
          return h('tr', { key: i }, h('td', null, s.item), h('td', null, s.reason));
        }))));
  }

  // How each Notion database maps to KMS properties, and what the import will skip.
  function FieldMapping(props) {
    return h('div', { className: 'kms-import' },
      (props.databases || []).map(function (db, d) {
        return h('section', { key: d, className: 'kms-import__section' },
          h('h3', { className: 'kms-import__title' }, h(Icon, { name: 'database', size: 18 }), db.name, db.meta ? h('span', { className: 'kms-import__meta' }, db.meta) : null),
          h('table', { className: 'kms-import__table kms-import__table--map' },
            h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Поле в Notion'), h('th', { scope: 'col' }, 'Тип'), h('th', { scope: 'col' }, 'Свойство в KMS'))),
            h('tbody', null, (db.rows || []).map(function (r, i) {
              return h('tr', { key: i },
                h('th', { scope: 'row' }, r.field),
                h('td', null, r.type),
                h('td', null, r.options
                  ? h(Field, { kind: 'select', label: 'Свойство для «' + r.field + '»', hideLabel: true, value: r.value, options: r.options, hint: r.hint })
                  : h('span', { className: 'kms-import__fixed' }, r.value, r.hint ? h('span', { className: 'kms-import__meta' }, r.hint) : null)));
            }))));
      }),
      h(SkippedTable, { items: props.skipped, title: props.skippedTitle, description: props.skippedDescription }));
  }

  // What an import created, where to check it, and what it skipped.
  function ImportReport(props) {
    return h('div', { className: 'kms-import' },
      h('section', { className: 'kms-import__section' },
        h('p', { className: 'kms-import__done', role: 'status' }, h(Icon, { name: 'check', size: 18, strokeWidth: 2 }), props.summary),
        h('h3', { className: 'kms-import__title' }, props.checksTitle || 'Что проверить'),
        h('ul', { className: 'kms-import__checks' }, (props.checks || []).map(function (c, i) {
          return h('li', { key: i },
            h('span', null, c.label, c.description ? h('span', { className: 'kms-import__meta' }, c.description) : null),
            h('a', { href: c.href || '#', className: 'kms-import__open' }, h(Icon, { name: c.icon || 'page', size: 15 }), c.link));
        }))),
      h(SkippedTable, { items: props.skipped, title: props.skippedTitle || 'Не перенесено' }));
  }

  // Progress of a task that runs in KMS: reading an archive, importing, preparing a draft.
  function TaskProgress(props) {
    var ind = props.progress === undefined;
    return h('section', { className: 'kms-task', 'aria-label': props.label || props.title },
      h('div', { className: 'kms-task__status', role: 'status' },
        h('p', { className: 'kms-task__title' }, props.title),
        props.description ? h('p', { className: 'kms-task__desc' }, renderParts(props.description)) : null),
      h('span', { className: cx('kms-task__bar', ind && 'kms-task__bar--indeterminate'), role: 'progressbar', 'aria-label': props.title,
        'aria-valuenow': ind ? undefined : props.progress, 'aria-valuemin': ind ? undefined : 0, 'aria-valuemax': ind ? undefined : 100 },
        h('span', { style: ind ? undefined : { width: props.progress + '%' } })),
      props.children ? h('div', { className: 'kms-actions' }, props.children) : null);
  }

  // A PDF page with the found or selected fragment, and a side panel with contents and page navigation.
  function pdfTocItems(items, depth) {
    return h('ul', { className: 'kms-pdf__toc', role: depth === 1 ? 'tree' : 'group', 'aria-label': depth === 1 ? 'Оглавление' : undefined },
      items.map(function (t, i) {
        var kids = t.children || [];
        var open = kids.length && !t.collapsed;
        return h('li', { key: i, role: 'treeitem', 'aria-level': depth, 'aria-expanded': kids.length ? String(!!open) : undefined, 'aria-current': t.current ? 'location' : undefined,
            className: cx('kms-pdf__tocitem', 'kms-pdf__tocitem--l' + depth, t.current && 'kms-pdf__tocitem--current') },
          h('span', { className: 'kms-pdf__tocrow' },
            kids.length ? h('span', { className: 'kms-pdf__twisty', 'aria-hidden': 'true' }, h(Icon, { name: open ? 'chevronDown' : 'chevronRight', size: 14, strokeWidth: 1.8 })) : h('span', { className: 'kms-pdf__twisty' }),
            h('a', { href: t.href || '#', lang: t.lang, tabIndex: t.current ? 0 : -1 }, h('span', { className: 'kms-pdf__toctext' }, t.text), t.page ? h('span', { className: 'kms-pdf__tocpage' }, t.page) : null)),
          open ? pdfTocItems(kids, depth + 1) : null);
      }));
  }

  function PhonePdfTocItem(props) {
    var item = props.item;
    var id = React.useId();
    var kids = item.children || [];
    var state = React.useState(!item.collapsed);
    var open = state[0];
    return h('li', { className: cx('kms-pdf__tocitem', 'kms-pdf__tocitem--l' + props.depth, item.current && 'kms-pdf__tocitem--current') },
      h('div', { className: 'kms-pdf__tocrow' },
        kids.length ? h(Button, { variant: 'ghost', size: 'sm', icon: open ? 'chevronDown' : 'chevronRight', iconOnly: true,
          ariaLabel: (open ? 'Свернуть: ' : 'Развернуть: ') + item.text, expanded: open, controls: id, onClick: function () { state[1](!open); } }) : null,
        h('a', { href: item.href || '#', lang: item.lang, 'aria-current': item.current ? 'location' : undefined },
          h('span', { className: 'kms-pdf__toctext' }, item.text), item.page ? h('span', { className: 'kms-pdf__tocpage' }, item.page) : null)),
      kids.length ? h('ul', { id: id, className: 'kms-pdf__toc', hidden: !open }, kids.map(function (child, i) {
        return h(PhonePdfTocItem, { key: i, item: child, depth: props.depth + 1 });
      })) : null);
  }

  // One PDF page under a toolbar, with a contents panel on the right (ADR 0039).
  // `tocMode` is hidden, overlay (shown over the page on hover or focus of the toggle or the right edge) or pinned (a column).
  // While a fragment is selected, its panel (children) takes the right column and the contents stay available as an overlay.
  function PdfViewer(props) {
    var region = props.mode === 'region';
    var toc = props.toc || [];
    var tocMode = props.tocMode || 'hidden';
    var hasSide = !!props.children;
    var pinned = tocMode === 'pinned' && !hasSide;
    var overlay = tocMode === 'overlay' || (tocMode === 'pinned' && hasSide && props.tocOpen);
    var tocId = 'kms-pdf-toc';
    var a4 = props.paper === 'a4';
    var phone = props.layout === 'phone';
    if (phone && props.contentsOnly) {
      return h('nav', { className: 'kms-pdf-toc--phone', 'aria-label': 'Оглавление документа' },
        toc.length ? h('ul', { className: 'kms-pdf__toc' }, toc.map(function (item, i) {
          return h(PhonePdfTocItem, { key: i, item: item, depth: 1 });
        })) : h('p', { className: 'kms-pdf__none' }, 'В документе нет оглавления.'));
    }
    var tocPanel = h('nav', { id: tocId, className: cx('kms-pdf__contents', overlay && 'kms-pdf__contents--overlay'), 'aria-label': 'Оглавление документа' },
      h('div', { className: 'kms-pdf__contentshead' },
        h('h2', { className: 'kms-pdf__label' }, 'Оглавление', toc.length ? h('span', { className: 'kms-fragment__count' }, props.tocCount || toc.length) : null),
        h('button', { type: 'button', className: cx('kms-btn kms-btn--ghost kms-pdf__pin', pinned && 'kms-pdf__pin--on'), 'aria-pressed': pinned ? 'true' : 'false', 'aria-label': 'Закрепить оглавление', title: pinned ? 'Открепить оглавление' : 'Закрепить оглавление' }, h(Icon, { name: 'pin', size: 18 })),
        overlay ? h(Button, { variant: 'ghost', size: 'sm', icon: 'close', iconOnly: true, ariaLabel: 'Скрыть оглавление' }) : null),
      toc.length ? pdfTocItems(toc, 1) : h('p', { className: 'kms-pdf__none' }, 'В документе нет оглавления.'));
    var sheet = function (extra) {
      return h('article', { className: cx('kms-pdf__sheet', a4 && 'kms-pdf__sheet--a4', extra && 'kms-pdf__sheet--next'), 'aria-label': extra ? 'Страница ' + (props.page + 1) + ' из ' + props.pages : 'Страница ' + props.page + ' из ' + props.pages },
        extra ? extra : [
          props.source ? h('p', { key: 's', className: 'kms-pdf__source', lang: props.sourceLang }, props.source) : null,
          props.heading ? h('h2', { key: 'h', className: 'kms-pdf__heading', lang: props.lang }, props.heading) : null,
          props.before ? h('p', { key: 'b', className: 'kms-pdf__text', lang: props.lang }, renderParts(props.before)) : null,
          props.passage || region ? h('div', { key: 'f', className: cx('kms-pdf__fragment', region && 'kms-pdf__fragment--region'), lang: props.lang, 'aria-label': region ? 'Выделенная область' : undefined },
            props.passage ? h(props.plain ? 'span' : 'mark', null, renderParts(props.passage)) : null,
            region ? h('span', { className: 'kms-pdf__handle kms-pdf__handle--start', 'aria-hidden': 'true' }) : null,
            region ? h('span', { className: 'kms-pdf__handle kms-pdf__handle--end', 'aria-hidden': 'true' }) : null) : null,
          props.after ? h('p', { key: 'a', className: 'kms-pdf__text', lang: props.lang }, renderParts(props.after)) : null,
          h('p', { key: 'n', className: 'kms-pdf__folio' }, props.page)]);
    };
    var toolbar = h('div', { className: 'kms-pdf__toolbar', role: 'toolbar', 'aria-label': 'Просмотр документа' },
      h('div', { className: 'kms-pdf__pages' },
        h(Button, { variant: 'secondary', size: 'sm', icon: 'chevronLeft', iconOnly: true, ariaLabel: 'Предыдущая страница', href: props.previousHref, disabled: props.page <= 1 }),
        h(Field, { kind: 'number', label: 'Страница', hideLabel: true, inline: true, value: props.page, min: 1, max: props.pages, width: 72, suffix: 'из ' + props.pages }),
        h(Button, { variant: 'secondary', size: 'sm', icon: 'chevronRight', iconOnly: true, ariaLabel: 'Следующая страница', href: props.nextHref, disabled: props.page >= props.pages }),
        phone ? h(Button, { variant: 'secondary', icon: 'list', iconOnly: true, ariaLabel: 'Оглавление',
          href: props.tocHref, expanded: !!props.tocOpen, className: 'kms-pdf__toctoggle' }) : null),
      h(Field, { kind: 'select', label: 'Масштаб', hideLabel: true, value: 'fit', width: 150, options: [{ value: 'fit', label: props.zoom || 'По ширине' }, { value: 'page', label: 'Страница целиком' }, { value: '100', label: '100 %' }] }),
      h(Button, { variant: 'text', icon: region ? 'text' : 'layout', href: props.modeHref }, region ? 'Выделить текст' : 'Выделить область'),
      phone ? null : h('span', { className: 'kms-pdf__spacer' }),
      phone ? null : h(Button, { variant: 'secondary', size: 'sm', icon: 'list', href: props.tocHref, controls: tocId, expanded: pinned || overlay, className: cx('kms-pdf__toctoggle', (pinned || overlay) && 'kms-pdf__toctoggle--on') }, 'Оглавление'));
    return h('div', { className: cx('kms-pdf', phone && 'kms-pdf--phone', !phone && (pinned || hasSide) && 'kms-pdf--side') },
      toolbar,
      h('div', { className: 'kms-pdf__body' },
        h('div', { className: 'kms-pdf__stage' },
          sheet(),
          a4 && props.next ? sheet(typeof props.next === 'string' ? h('p', { className: 'kms-pdf__text' }, props.next) : props.next) : null,
          !phone && overlay ? tocPanel : null,
          !phone && (tocMode === 'overlay' || !hasSide) ? h('span', { className: 'kms-pdf__edge', 'aria-hidden': 'true' }) : null),
        !phone && pinned ? h('aside', { className: 'kms-pdf__side' }, tocPanel) : null,
        hasSide ? h(phone ? 'div' : 'aside', { className: 'kms-pdf__side' }, props.children) : null),
      phone && props.fragmentHref ? h('div', { className: 'kms-pdf__fragment-action' },
        h(Button, { icon: region ? 'layout' : 'text', href: props.fragmentHref }, 'Действия с фрагментом')) : null);
  }

  // Actions for a selected text fragment or scan region, the copied-reference confirmation, and fragment comments.
  function FragmentActions(props) {
    var region = props.kind === 'region';
    var comments = props.comments || [];
    return h('div', { className: 'kms-fragment' },
      h('section', { className: 'kms-fragment__group', 'aria-labelledby': 'kms-fr-sel' },
        h('h2', { id: 'kms-fr-sel', className: 'kms-pdf__label' }, region ? 'Выделенная область' : 'Выделенный текст'),
        props.copied
          ? h('div', { className: 'kms-fragment__copied', role: 'status' },
              h('p', { className: 'kms-fragment__ok' }, h(Icon, { name: 'check', size: 16, strokeWidth: 2 }), 'Ссылка на фрагмент скопирована'),
              h('p', { className: 'kms-fragment__hint' }, props.copiedHint || 'Вставьте её в страницу: появится цитата со ссылкой на источник.'))
          : null,
        region && !props.composing ? h('p', { className: 'kms-fragment__hint' }, props.regionHint || 'С клавиатуры: стрелки двигают угол, Enter закрепляет его, Escape отменяет выделение.') : null,
        props.composing ? null : h('div', { className: 'kms-fragment__actions' },
          region ? h(Button, { variant: 'secondary', size: 'sm', icon: 'layout', href: props.adjustHref }, 'Изменить границы') : null,
          h(Button, { variant: 'secondary', size: 'sm', icon: 'comment', href: props.commentHref }, 'Комментировать'),
          h(Button, { variant: props.copied ? 'secondary' : 'primary', size: 'sm', icon: 'copy', href: props.copyHref }, props.copied ? 'Скопировать снова' : 'Копировать ссылку на фрагмент')),
        props.children),
      h('section', { className: 'kms-fragment__group', 'aria-labelledby': 'kms-fr-com' },
        h('h2', { id: 'kms-fr-com', className: 'kms-pdf__label' }, 'Комментарии к фрагменту', h('span', { className: 'kms-fragment__count' }, comments.length)),
        comments.length ? h('ul', { className: 'kms-fragment__comments' }, comments.map(function (c, i) {
          return h('li', { key: i },
            h('p', { className: 'kms-fragment__who' }, h(Person, { name: c.author, size: 20 }),
              h('span', { className: cx('kms-badge', c.audience === 'group' ? 'kms-badge--group' : 'kms-badge--private') }, h(Icon, { name: c.audience === 'group' ? 'users' : 'lock', size: 12, strokeWidth: 1.8 }), c.audience === 'group' ? 'Группе' : 'Только мне')),
            h('p', { className: 'kms-fragment__text' }, renderParts(c.text)),
            c.link ? h('a', { href: c.link.href || '#', className: 'kms-pagelink' }, h(Icon, { name: 'page', size: 15 }), c.link.text) : null);
        })) : h('p', { className: 'kms-pdf__none' }, 'Комментариев пока нет.')));
  }

  // The recording player. When the audio stayed on the GM's computer, it says so instead.
  function AudioPlayer(props) {
    if (props.local) {
      return h('section', { className: 'kms-player kms-player--local', 'aria-label': 'Аудиозапись' },
        h(Icon, { name: 'monitor', size: 22, strokeWidth: 1.5, color: 'var(--navy)' }),
        h('div', null,
          h('p', { className: 'kms-player__title' }, 'Аудио хранится на ' + (props.device || 'этом компьютере')),
          h('p', { className: 'kms-player__meta' }, props.note || 'В пространство передан только транскрипт, поэтому прослушать запись здесь нельзя.')));
    }
    return h('section', { className: 'kms-player', 'aria-label': 'Аудиозапись ' + (props.title || '') },
      h(Button, { variant: 'secondary', icon: props.playing ? 'pause' : 'play', iconOnly: true, ariaLabel: props.playing ? 'Пауза' : 'Воспроизвести' }),
      h('div', { className: 'kms-player__body' },
        h('p', { className: 'kms-player__title' }, props.title),
        h('div', { className: 'kms-player__track' },
          h('input', { type: 'range', className: 'kms-player__seek', min: 0, max: 100, defaultValue: props.value || 0, 'aria-label': 'Позиция воспроизведения', 'aria-valuetext': props.position + ' из ' + props.duration }),
          h('span', { className: 'kms-player__time' }, props.position, ' / ', props.duration))));
  }

  // Transcript lines with speakers and timecodes. A timecode seeks the player when the audio is in KMS.
  // `editing` opens one line for correction in place; a failed save keeps the text and says so.
  function PhoneTranscriptList(props) {
    var active = React.useState(null);
    var edited = React.useState({});
    var ed = props.editing || active[0];
    function save(index, text) {
      edited[1](Object.assign({}, edited[0], { [index]: text }));
      active[1](null);
    }
    return h('ol', { className: 'kms-transcript-list', 'aria-label': props.caption || 'Транскрипт' },
      (props.rows || []).map(function (r, i) {
        var open = ed && ed.index === i;
        var selected = r.current || r.found || open;
        var text = edited[0][i] ?? r.text;
        return h('li', { key: i, className: cx('kms-transcript-list__line', selected && 'kms-transcript-list__line--active'), 'aria-current': r.current ? 'true' : undefined },
          h('div', { className: 'kms-transcript-list__head' },
            h('strong', null, r.speaker),
            props.seek
              ? h(Button, { variant: 'text', size: 'sm', icon: 'play', href: r.seekHref, ariaLabel: 'Слушать с ' + r.time }, r.time)
              : h('span', { className: 'kms-transcript-list__time' }, r.time),
            open ? null : h(Button, { variant: 'text', size: 'sm', href: ed ? undefined : r.editHref,
              disabled: !!ed, ariaLabel: 'Исправить реплику ' + r.speaker + ', ' + r.time,
              onClick: r.editHref ? undefined : function () { active[1]({ index: i, value: text }); } }, 'Исправить')),
          open ? h('div', { className: 'kms-transcript__edit' },
            h(Field, { kind: 'textarea', label: 'Реплика ' + r.speaker + ', ' + r.time, hideLabel: true, value: ed.value ?? text, rows: 3, error: ed.error,
              onChange: props.editing ? undefined : function (event) { active[1]({ index: i, value: event.target.value }); } }),
            h('div', { className: 'kms-actions' },
              h(Button, { size: 'sm', icon: ed.error ? 'refresh' : 'check', href: ed.saveHref, onClick: props.editing ? undefined : function () { save(i, ed.value); } }, ed.error ? 'Повторить сохранение' : 'Сохранить'),
              h(Button, { variant: 'secondary', size: 'sm', href: ed.cancelHref, onClick: props.editing ? undefined : function () { active[1](null); } }, 'Отменить')))
            : h('p', null, text));
      }));
  }

  function TranscriptTable(props) {
    if (props.layout === 'phone') return h(PhoneTranscriptList, props);
    var ed = props.editing;
    return h('table', { className: 'kms-transcript' },
      h('caption', { className: 'kms-vh' }, props.caption || 'Транскрипт'),
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Время'), h('th', { scope: 'col' }, 'Участник'), h('th', { scope: 'col' }, 'Реплика'), h('th', { scope: 'col' }, h('span', { className: 'kms-vh' }, 'Действия')))),
      h('tbody', null, (props.rows || []).map(function (r, i) {
        var open = ed && ed.index === i;
        return h('tr', { key: i, className: cx(open && 'kms-transcript__row--edit', r.found && 'kms-transcript__row--found', r.current && 'kms-transcript__row--current'), 'aria-current': r.current ? 'true' : undefined },
          h('td', { className: 'kms-transcript__time' }, props.seek
            ? h('button', { type: 'button', className: 'kms-transcript__seek', 'aria-label': 'Слушать с ' + r.time }, h(Icon, { name: 'play', size: 13, strokeWidth: 1.8 }), r.time)
            : r.time),
          h('td', null, r.speaker),
          h('td', null, open
            ? h('div', { className: 'kms-transcript__edit' },
                h(Field, { kind: 'textarea', label: 'Реплика ' + r.speaker + ', ' + r.time, hideLabel: true, value: ed.value || r.text, rows: 2, error: ed.error }),
                h('div', { className: 'kms-actions' },
                  h(Button, { size: 'sm', icon: ed.error ? 'refresh' : 'check' }, ed.error ? 'Повторить сохранение' : 'Сохранить'),
                  h(Button, { variant: 'secondary', size: 'sm' }, 'Отменить')))
            : r.text),
          h('td', { className: 'kms-transcript__act' }, open ? null : h(Button, { variant: 'text', disabled: !!ed, ariaLabel: 'Исправить реплику ' + r.speaker + ', ' + r.time }, 'Исправить')));
      })));
  }

  // An AI draft of the session recap: editable text, where to save it, and who can read the page.
  function RecapDraft(props) {
    var destination = React.useState(props.parent || '');
    var saveHref = props.saveByParent ? props.saveByParent[destination[0]] : props.saveHref;
    var missingParent = props.saveByParent && !saveHref;
    return h('section', { className: 'kms-recap', 'aria-labelledby': 'kms-recap-t' },
      h('h2', { id: 'kms-recap-t', className: 'kms-recap__title' }, props.title),
      props.source ? h('p', { className: 'kms-recap__meta' }, renderParts(props.source)) : null,
      h(Field, { kind: 'textarea', label: 'Текст рекапа', value: props.text, rows: props.rows || 4, hint: 'Черновик можно править до сохранения.' }),
      h('div', { className: 'kms-recap__fields' },
        h(Field, { kind: 'select', label: 'Сохранить под страницей', value: props.parent, options: props.parents, hint: props.parentHint,
          onChange: props.saveByParent ? function (event) { destination[1](event.target.value); } : undefined }),
        h(Field, { kind: 'select', label: 'Кто может читать', value: props.access, options: props.accessOptions, hint: props.accessHint || 'Доступ к аудиозаписи и транскрипту не меняется.' })),
      h('div', { className: 'kms-actions' },
        h(Button, { icon: 'check', href: saveHref,
          unavailable: missingParent, hint: missingParent ? 'Сначала выберите страницу.' : undefined }, 'Сохранить как страницу'),
        h(Button, { variant: 'secondary', href: props.backHref }, 'К транскрипту'),
        h(Button, { variant: 'text', tone: 'danger', icon: 'trash', href: props.deleteHref }, 'Удалить черновик')),
      props.note ? h('p', { className: 'kms-recap__meta' }, renderParts(props.note)) : null);
  }

  function readSettingsPreview(key) {
    try { return JSON.parse(window.sessionStorage.getItem('kms:preview:settings:' + key)) || {}; } catch (_) { return {}; }
  }

  function PhoneSettingsForm(props) {
    var config = props.config;
    var [values, setValues] = React.useState(function () {
      var previous = config.prefill === false ? {} : readSettingsPreview(config.key);
      return Object.fromEntries(config.fields.map(function (field) {
        return [field.id, field.error ? field.value : previous[field.id] ?? field.value ?? ''];
      }));
    });
    var [errors, setErrors] = React.useState(function () {
      return Object.fromEntries(config.fields.map(function (field) { return [field.id, field.error]; }));
    });
    var follow = React.useRef();

    function save(event) {
      event.preventDefault();
      var next = {}, invalid = {};
      config.fields.forEach(function (field) {
        var text = values[field.id].trim();
        next[field.id] = text;
        if (field.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) invalid[field.id] = 'Введите полный адрес, например ira@example.test.';
        else if (field.required && !text) invalid[field.id] = 'Заполните поле «' + field.label + '».';
      });
      setErrors(invalid);
      if (Object.keys(invalid).length) {
        var inputs = event.currentTarget.querySelectorAll('input, select, textarea');
        var first = config.fields.findIndex(function (field) { return invalid[field.id]; });
        inputs[first]?.focus();
        return;
      }
      try { window.sessionStorage.setItem('kms:preview:settings:' + config.key, JSON.stringify(next)); } catch (_) { /* Preview only. */ }
      follow.current.click();
    }

    return h('form', { className: 'kms-settings__content', noValidate: true, onSubmit: save, 'aria-label': props.label },
      config.fields.map(function (field) {
        return h(Field, Object.assign({}, field, { key: field.id, value: values[field.id], error: errors[field.id],
          onChange: function (event) {
            var value = event.target.value;
            setValues(function (previous) { return Object.assign({}, previous, { [field.id]: value }); });
            setErrors(function (previous) { return Object.assign({}, previous, { [field.id]: undefined }); });
          } }));
      }),
      h('div', { className: 'kms-actions' },
        h(Button, { type: 'submit', icon: config.icon }, config.submitLabel),
        h(Button, { variant: 'secondary', href: config.cancelHref }, 'Отменить')),
      h('a', { hidden: true, tabIndex: -1, ref: follow, href: config.submitHref }));
  }

  function SettingsWindow(props) {
    var sections = props.sections || [];
    React.useEffect(function () {
      if (!props.clearPreview) return;
      try { window.sessionStorage.removeItem('kms:preview:settings:' + props.clearPreview); } catch (_) { /* Preview only. */ }
    }, [props.clearPreview]);
    if (props.layout === 'phone') {
      return h('div', { className: 'kms-settings--phone' }, props.form
        ? h(PhoneSettingsForm, { config: props.form, label: props.sectionLabel })
        : props.children
        ? h('section', { className: 'kms-settings__content', 'aria-label': props.sectionLabel }, props.children)
        : h('nav', { className: 'kms-settings__nav', 'aria-label': 'Разделы настроек' }, sections.map(function (section, index) {
            return h('div', { key: section.label || index, className: 'kms-settings__group' },
              section.label ? h('p', null, section.label) : null,
              h('ul', null, section.items.map(function (item) {
                return h('li', { key: item.id }, h('a', { href: item.href },
                  h(Icon, { name: item.icon, size: 19 }), item.label, h(Icon, { name: 'chevronRight', size: 18 })));
              })));
          })));
    }
    var interior = h('div', { className: 'kms-settings' },
      h('nav', { className: 'kms-settings__nav', 'aria-label': 'Разделы настроек' },
        sections.map(function (section, index) {
          return h('div', { key: section.label || index, className: 'kms-settings__group' },
            section.label ? h('p', null, section.label) : null,
            h('ul', null, section.items.map(function (item) {
              return h('li', { key: item.id }, h('a', { href: item.href || '#', 'aria-current': props.active === item.id ? 'page' : undefined }, item.label));
            })));
        })),
      h('section', { className: 'kms-settings__content', 'aria-label': props.sectionLabel }, props.children));
    if (props.background) {
      return h('div', { className: 'kms-settings__background', inert: '', 'aria-hidden': 'true' },
        h('p', { className: 'kms-dialog__title' }, props.title || 'Настройки'), interior);
    }
    return h(Dialog, { title: props.title || 'Настройки', width: 880, modal: props.modal, scrim: props.scrim, placement: props.placement,
      style: { boxSizing: 'border-box', maxHeight: 'calc(100vh - 48px)', overflow: 'auto' } }, interior);
  }

  function SettingRow(props) {
    var preview = props.preview;
    var value = preview ? readSettingsPreview(preview.key)[preview.field] : undefined;
    var description = value === undefined ? props.description : (preview.labels ? preview.labels[value] : value);
    return h('div', { className: 'kms-settingrow' },
      h('div', { className: 'kms-settingrow__text' },
        h('p', { lang: props.lang, className: 'kms-settingrow__label' }, props.label),
        description ? h('p', { className: 'kms-settingrow__detail' }, renderParts(description)) : null),
      props.children ? h('div', { className: 'kms-settingrow__value' }, props.children) : null);
  }

  function MemberList(props) {
    var items = props.items || [];
    var invite = props.invitePreview;
    var address = invite && readSettingsPreview(invite.key).email;
    if (address) items = [{ name: address, meta: 'Ожидает ответа', pending: true,
      actionLabel: 'Отменить приглашение', actionHref: invite.cancelHref }];
    if (!items.length) return h(EmptyState, { icon: 'users', title: props.emptyTitle || 'Нет участников', description: props.emptyDescription });
    return h('ul', { className: 'kms-settingslist', 'aria-label': props.label }, items.map(function (item) {
      return h('li', { key: item.name, className: 'kms-settingslist__row' },
        item.pending ? h(Icon, { name: 'mail', size: 22, color: 'var(--navy)' })
          : h(Avatar, { initial: item.name.charAt(0), size: 32, tone: item.you ? 'amber' : 'navy' }),
        h('div', { className: 'kms-memberlist__person' },
          h('strong', null, item.name), item.meta ? h('span', null, item.meta) : null),
        item.role ? h('span', { className: 'kms-settingrow__detail' }, item.role) : null,
        !props.readOnly && item.actionLabel ? h(Button, { variant: 'text', tone: item.danger ? 'danger' : undefined, onClick: item.onAction, href: item.actionHref,
          ariaLabel: item.actionLabel + ': ' + item.name }, item.actionLabel) : null);
    }));
  }

  var AI_PROVIDERS = [
    { value: 'openai', label: 'OpenAI', address: 'https://api.openai.com/v1' },
    { value: 'anthropic', label: 'Anthropic', address: 'https://api.anthropic.com/v1' },
    { value: 'google', label: 'Google', address: 'https://generativelanguage.googleapis.com/v1beta' },
    { value: 'compatible', label: 'Совместимый с OpenAI' }
  ];
  var AI_TASKS = [
    { task: 'speech', label: 'Распознавание речи', description: 'Транскрипты аудиозаписей на сервере KMS' },
    { task: 'text', label: 'Тексты и краткое содержание', description: 'Краткое содержание записей и черновики' },
    { task: 'search', label: 'Поиск по смыслу', description: 'Поиск по смыслу и на других языках' }
  ];

  // The workbench exercises these phone states locally. Production checks run with the selected provider.
  function PhoneAiConnection(props) {
    var [providerId, setProvider] = React.useState(props.provider || 'openai');
    var [customAddress, setCustomAddress] = React.useState(props.address || '');
    var [stage, setStage] = React.useState(props.state || 'empty');
    var [message, setMessage] = React.useState(props.error || '');
    var [models, setModels] = React.useState(props.models || []);
    var provider = AI_PROVIDERS.find(function (item) { return item.value === providerId; });
    var address = provider.address || customAddress;
    var checking = stage === 'checking';
    var form = React.useRef();
    var timer = React.useRef();
    var checked = React.useRef(false);
    var usedKey = React.useRef(false);
    var connectedHeading = React.useRef();
    var disconnectDialog = React.useRef();
    var disconnected = React.useRef(false);

    React.useEffect(function () {
      return function () { clearTimeout(timer.current); };
    }, []);
    React.useEffect(function () {
      if (stage === 'empty' && disconnected.current) {
        disconnected.current = false;
        form.current?.querySelector('select')?.focus();
      }
      if (!checked.current) return;
      if (stage === 'connected') connectedHeading.current?.focus();
      else if (stage === 'invalid' || stage === 'unreachable') form.current?.querySelector('[aria-invalid=true]')?.focus();
    }, [stage]);

    function clearError() {
      if (stage === 'invalid' || stage === 'unreachable') setStage('empty');
    }

    function selectProvider(event) {
      setProvider(event.target.value);
      clearError();
    }

    function check(event) {
      event.preventDefault();
      if (checking) return;
      checked.current = true;
      var key = event.currentTarget.querySelector('input[type=password]').value.trim();
      var url;
      try { url = new URL(address); } catch (_) { /* Invalid address stays available for correction. */ }
      if (!url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
        setMessage('Введите полный адрес API, например https://example.test/v1.');
        setStage('unreachable');
        return;
      }
      var local = /^(localhost$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/i.test(url.hostname);
      if (!key && (providerId !== 'compatible' || !local)) {
        setMessage('Введите ключ API для этого провайдера.');
        setStage('invalid');
        return;
      }
      usedKey.current = !!key;
      setStage('checking');
      timer.current = setTimeout(function () {
        if (url.hostname.endsWith('.invalid')) {
          setMessage('Адрес не отвечает. Проверьте адрес API и повторите.');
          setStage('unreachable');
        } else if (key === 'demo-rejected') {
          setMessage('Провайдер отклонил ключ. Проверьте его и повторите.');
          setStage('invalid');
        } else {
          setModels((props.presets || {})[providerId] || []);
          setStage('connected');
        }
      }, 280);
    }

    function updateModel(task, changes) {
      setModels(function (earlier) {
        var row = earlier.find(function (item) { return item.task === task; }) || { task: task };
        return earlier.filter(function (item) { return item.task !== task; }).concat(Object.assign({}, row, changes));
      });
    }

    function closeDisconnect() {
      disconnectDialog.current.close();
    }

    function disconnect() {
      closeDisconnect();
      checked.current = false;
      usedKey.current = false;
      disconnected.current = true;
      setModels([]);
      setStage('empty');
    }

    function withRecoveryBar(content, canResume) {
      return props.recoveryTask ? h('div', { className: 'kms-ai-recovery' },
        h(MobileBar, { title: 'Доступ к AI', subtitle: 'Аккаунт', titleHeading: true, more: false,
          backLabel: 'К исходному экрану', backHref: canResume ? props.successHref : props.cancelHref }),
        content) : content;
    }

    if (stage === 'connected') {
      var recoveryModel = models.find(function (item) { return item.task === props.recoveryTask; });
      var canResume = recoveryModel && !recoveryModel.unsupported && !!(recoveryModel.value || '').trim();
      return withRecoveryBar(h('div', { className: 'kms-ai kms-ai--phone' },
        h('div', { ref: connectedHeading, role: 'status', tabIndex: -1 },
          h(SettingRow, { label: provider.label, description: address + (checked.current ? (usedKey.current ? ' · ключ скрыт' : ' · без ключа') : props.suffix ? ' · ключ •••• ' + props.suffix : '') },
            h(Select, { tone: 'success' }, 'Подключено'))),
        props.recoveryTask ? canResume
          ? h(Notice, { title: 'Доступ к AI настроен', description: props.returnDescription, icon: 'check' },
              h(Button, { href: props.successHref }, props.successLabel))
          : h(Notice, { title: 'Для этой задачи нужна модель', description: 'Выберите модель ниже или подключите другого провайдера.', icon: 'warning', tone: 'warning' })
          : null,
        h('div', { className: 'kms-actions' },
          h(Button, { variant: 'secondary', onClick: function () { checked.current = false; setStage('empty'); } }, 'Изменить подключение'),
          props.disconnectDescription ? h(Button, { variant: 'text', tone: 'danger', hasPopup: 'dialog',
            onClick: function () {
              disconnectDialog.current.showModal();
              disconnectDialog.current.querySelector('.kms-btn--primary')?.focus();
            } }, 'Отключить')
            : props.removeHref ? h(Button, { variant: 'text', tone: 'danger', href: props.removeHref }, 'Отключить') : null),
        props.disconnectDescription ? h('dialog', { ref: disconnectDialog, className: 'kms-ai__disconnect',
          role: 'alertdialog', 'aria-label': 'Отключить AI?' },
          h(BottomSheet, { title: 'Отключить AI?', description: props.disconnectDescription,
            role: 'presentation', modal: false, scrim: false, closable: false },
            h('p', { className: 'kms-settingrow__detail' }, provider.label),
            h(SheetActions, { stack: true },
              h(Button, { variant: 'secondary', tone: 'danger', onClick: disconnect }, 'Отключить AI'),
              h(Button, { onClick: closeDisconnect }, 'Отменить')))) : null,
        h('div', { className: 'kms-ai__models', role: 'group', 'aria-label': 'Модели по задачам' },
          h('p', { className: 'kms-ai__heading' }, 'Модели по задачам'),
          AI_TASKS.map(function (task) {
            var model = models.find(function (item) { return item.task === task.task; }) || {};
            if (model.unsupported) return h(SettingRow, { key: task.task, label: task.label, description: model.note },
              h(Select, null, 'Недоступно'));
            var options = model.options || [];
            var manual = model.manual || !options.length;
            var label = task.label + (manual ? ' · ID модели' : ' · модель');
            return h(SettingRow, { key: task.task, label: task.label, description: task.description },
              manual ? h('div', { className: 'kms-ai__manual' },
                h(Field, { key: 'manual', label: label, hideLabel: true, placeholder: 'ID модели', value: model.value, autoFocus: !!model.justOpened,
                  onChange: function (event) { updateModel(task.task, { value: event.target.value }); } }),
                options.length ? h(Button, { variant: 'text', onClick: function () { updateModel(task.task, { manual: false, value: options[0] }); } }, 'Выбрать из списка') : null)
                : h(Field, { key: 'list', kind: 'select', label: label, hideLabel: true, value: model.value,
                    options: options.concat([{ value: '__manual', label: 'Ввести вручную…' }]),
                    onChange: function (event) {
                      var value = event.target.value;
                      updateModel(task.task, value === '__manual' ? { manual: true, justOpened: true, value: '' } : { value: value });
                    } }));
          }))), canResume);
    }

    return withRecoveryBar(h('form', { ref: form, className: 'kms-ai kms-ai--phone', 'aria-label': 'Подключение AI', 'aria-busy': checking ? 'true' : undefined, onSubmit: check },
      h(Field, { kind: 'select', label: 'Провайдер', value: providerId, options: AI_PROVIDERS, disabled: checking, onChange: selectProvider }),
      h(Field, { key: 'address-' + providerId, label: 'Адрес API', value: address, readOnly: !!provider.address, disabled: checking,
        placeholder: 'https://', hint: provider.address ? 'Адрес задан провайдером.' : 'Введите адрес сервера API.',
        error: stage === 'unreachable' ? message : undefined, onChange: function (event) { setCustomAddress(event.target.value); clearError(); } }),
      h(Field, { key: 'key-' + providerId, label: 'Ключ API', kind: 'password', value: props.value, placeholder: 'Вставьте ключ',
        autoComplete: 'off', disabled: checking, hint: providerId === 'compatible' ? 'Для сервера в локальной сети ключ можно не указывать.' : 'После сохранения ключ будет скрыт.',
        error: stage === 'invalid' ? message : undefined, onChange: clearError }),
      h('div', { className: 'kms-actions' },
        h(Button, { type: 'submit', icon: checking ? 'refresh' : 'link', disabled: checking }, checking ? 'Проверяем подключение…' : 'Проверить подключение'),
        props.cancelHref ? h(Button, { variant: 'secondary', href: props.cancelHref }, 'Отменить') : null),
      h('p', { className: 'kms-settingrow__detail', role: 'status' }, checking
        ? 'Проверяем адрес и ключ. Введённые данные сохранятся.'
        : 'Подключение сохранится после успешной проверки.')));
  }

  // The account's AI connection: provider, API address and key, checked before saving, then a model per task (ADR 0045).
  function AiConnection(props) {
    if (props.layout === 'phone') return h(PhoneAiConnection, props);
    var state = props.state || 'empty';
    var provider = AI_PROVIDERS.filter(function (p) { return p.value === (props.provider || 'openai'); })[0] || AI_PROVIDERS[0];
    var compatible = provider.value === 'compatible';
    var address = props.address || provider.address || '';
    if (state === 'connected') {
      var models = props.models || [];
      return h('div', { className: 'kms-ai' },
        h(SettingRow, { label: provider.label, description: address + ' · ' + (props.suffix ? 'ключ •••• ' + props.suffix : 'без ключа') },
          h(Select, { tone: 'success' }, 'Подключено')),
        props.readOnly ? null : h('div', { className: 'kms-actions' },
          h(Button, { variant: 'secondary', href: props.editHref, onClick: props.onEdit }, 'Изменить подключение'),
          h(Button, { variant: 'text', tone: 'danger', href: props.removeHref, onClick: props.onRemove }, 'Отключить')),
        h('div', { className: 'kms-ai__models', role: 'group', 'aria-label': 'Модели по задачам' },
          h('p', { className: 'kms-ai__heading' }, 'Модели по задачам'),
          h('p', { className: 'kms-settingrow__detail' }, 'Список моделей получен от провайдера. Нужной нет в списке — выберите «Ввести вручную».'),
          AI_TASKS.map(function (task) {
            var m = models.filter(function (x) { return x.task === task.task; })[0] || {};
            if (m.unsupported) {
              return h(SettingRow, { key: task.task, label: task.label, description: m.note || 'У провайдера нет модели для этой задачи. Остальные задачи работают.' },
                h(Select, null, 'Недоступно'));
            }
            var options = (m.options || []).concat([{ value: '__manual', label: 'Ввести вручную…' }]);
            return h(SettingRow, { key: task.task, label: task.label, description: m.manual ? task.description + ' · ID модели введён вручную' : task.description },
              m.manual
                ? h(Field, { label: task.label + ' · ID модели', hideLabel: true, value: m.value, width: '300px', placeholder: 'ID модели' })
                : h(Field, { kind: 'select', label: task.label + ' · модель', hideLabel: true, value: m.value, options: options, width: '300px' }));
          })));
    }
    var checking = state === 'checking';
    var keyHint = compatible ? 'Для сервера в локальной сети ключ можно не указывать.' : 'Ключ хранится в вашем аккаунте и виден только как последние четыре символа.';
    var addressHint = compatible ? 'Например, https://openrouter.ai/api/v1. Без косой черты в конце.' : 'Адрес задан провайдером.';
    return h('form', { className: 'kms-ai', 'aria-label': 'Подключение AI', 'aria-busy': checking ? 'true' : undefined, onSubmit: function (e) { e.preventDefault(); } },
      h(Field, { kind: 'select', label: 'Провайдер', value: provider.value, options: AI_PROVIDERS, width: '320px' }),
      h(Field, { label: 'Адрес API', value: address, readOnly: !compatible, placeholder: compatible ? 'https://' : undefined,
        hint: addressHint, error: state === 'unreachable' ? props.error || 'Адрес не отвечает. Проверьте адрес и что сервер доступен из интернета.' : undefined }),
      h(Field, { label: compatible ? 'Ключ API (необязательно)' : 'Ключ API', kind: 'password', value: props.value, placeholder: 'Вставьте ключ', autoComplete: 'off',
        hint: keyHint, error: state === 'invalid' ? props.error || 'Провайдер отклонил ключ. Проверьте его и повторите.' : undefined }),
      h('div', { className: 'kms-actions' },
        h(Button, { type: 'submit', icon: checking ? 'refresh' : 'link', disabled: checking, className: checking ? 'kms-ai__checking' : undefined, onClick: props.onCheck }, checking ? 'Проверяем подключение…' : 'Проверить подключение'),
        props.cancelHref || props.onCancel ? h(Button, { variant: 'secondary', href: props.cancelHref, onClick: props.onCancel }, 'Отмена') : null),
      h('p', { className: 'kms-settingrow__detail', role: 'status' },
        checking ? 'Отправляем пробный запрос и получаем список моделей. Введённые данные сохранятся.' : 'Подключение сохранится, только когда проверка пройдёт.'));
  }

  function SourceVersionList(props) {
    var items = props.items || [];
    if (!items.length) return h(EmptyState, { icon: 'page', title: props.emptyTitle || 'Источников правил нет', description: props.emptyDescription });
    if (props.moduleForm) return h(PhoneSettingsForm, { label: 'Версии источников правил',
      config: Object.assign({}, props.moduleForm, { icon: 'check', submitLabel: 'Сохранить версии',
        fields: items.map(function (item) {
          return { id: item.title, label: item.title + ' · версия', kind: 'select', value: item.version, options: item.versions };
        }) }) });
    return h('ul', { className: 'kms-settingslist', 'aria-label': 'Источники правил' },
      items.map(function (item) {
        return h('li', { key: item.title },
          h(SettingRow, { label: item.title, lang: item.lang, description: item.description },
            props.readOnly ? item.version : h(Field, { kind: 'select', label: item.title + ' · версия', hideLabel: true, value: item.version, options: item.versions })));
      }));
  }

  function filterCondition(condition, index) {
    if (condition.conditions) return h(FilterGroup, { key: index, group: condition, depth: 1 });
    var name = 'Условие ' + (index + 1);
    return h('div', { key: index, className: 'kms-filterline', role: 'group', 'aria-label': name },
      h(Field, { kind: 'select', label: 'Свойство', options: condition.properties, value: condition.property }),
      h(Field, { kind: 'select', label: 'Условие', options: condition.operators, value: condition.operator }),
      h(Field, { kind: condition.values ? 'select' : 'text', label: 'Значение', options: condition.values, value: condition.value }),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Удалить условие ' + (index + 1), onClick: condition.onRemove }));
  }

  function FilterGroup(props) {
    var group = props.group;
    return h('fieldset', { className: 'kms-filtergroup' },
      h('legend', { className: 'kms-vh' }, props.depth ? 'Вложенная группа' : 'Группа условий'),
      h('div', { className: 'kms-filtergroup__heading' },
        h('span', { 'aria-hidden': 'true' }, props.depth ? 'Вложенная группа' : 'Группа условий'),
        h(Field, { label: 'Выполнены условия', hideLabel: true, kind: 'select', options: [{ value: 'И', label: 'И · все' }, { value: 'ИЛИ', label: 'ИЛИ · любое' }], value: group.operator })),
      (group.conditions || []).map(filterCondition),
      h('div', { className: 'kms-actions' },
        h(Button, { size: 'sm', variant: 'text', icon: 'plus', onClick: group.onAdd }, 'Добавить условие'),
        h(Button, { size: 'sm', variant: 'text', onClick: group.onAddGroup }, 'Добавить группу')));
  }

  function FilterBuilder(props) {
    // On a phone the BottomSheet gives the title, and its SheetActions carry «Применить» and «Отмена» (ADR 0053).
    if (props.layout === 'phone') return h('section', { className: 'kms-dbpanel kms-dbpanel--sheet', 'aria-label': 'Расширенный фильтр' }, h(FilterGroup, { group: props.group }));
    return h('section', { className: 'kms-dbpanel', 'aria-label': 'Расширенный фильтр' },
      h('h2', null, 'Расширенный фильтр'),
      h(FilterGroup, { group: props.group }),
      h('div', { className: 'kms-actions' },
        h(Button, { size: 'sm', href: props.applyHref, onClick: props.onApply }, 'Применить'),
        h(Button, { size: 'sm', variant: 'secondary', href: props.cancelHref, onClick: props.onCancel }, 'Отмена')));
  }

  function PropertyMenu(props) {
    if (props.layout === 'phone') return h(SheetMenu, { label: 'Свойство: ' + props.title, items: (props.items || []).map(function (item) {
      return { icon: item.icon, label: item.label, danger: item.icon === 'trash', unavailable: item.unavailable, hint: item.unavailable ? item.hint : undefined };
    }) });
    return h('section', { className: 'kms-menu kms-dbmenu', 'aria-label': 'Свойство: ' + props.title },
      h('div', { className: 'kms-dbmenu__head' }, h('h2', null, props.title), h('p', null, props.type)),
      (props.items || []).map(function (item) {
        return h(Button, { key: item.label, size: 'sm', variant: 'ghost', icon: item.icon, href: item.href,
          unavailable: item.unavailable, hint: item.hint, onClick: item.onClick }, item.label);
      }));
  }

  function propertyPicker(editing) {
    return h('div', { className: 'kms-menu kms-propertylist__picker', role: 'dialog', 'aria-label': editing.label || 'Выбор значения' },
      h(Field, { kind: 'search', label: editing.searchLabel || 'Найдите или создайте вариант', hideLabel: true, placeholder: editing.searchLabel || 'Найдите или создайте вариант', value: editing.query }),
      h('ul', { className: 'kms-propertylist__options', role: 'listbox', 'aria-label': editing.label || 'Варианты' },
        (editing.options || []).map(function (o, i) {
          return h('li', { key: i, role: 'option', 'aria-selected': o.selected ? 'true' : 'false', className: cx('kms-propertylist__option', o.selected && 'kms-propertylist__option--on') },
            h(Select, { tone: o.tone }, o.label), o.selected ? h(Icon, { name: 'check', size: 16, color: 'var(--navy)' }) : null);
        })));
  }

  // Record properties as a definition list. `editable` turns each value into an edit target and adds «Добавить свойство» (ADR 0046).
  function PropertyList(props) {
    var items = (props.items || []).filter(function (item) {
      var empty = item.value == null || item.value === '' || (Array.isArray(item.value) && !item.value.length);
      return item.visibility !== 'hidden' && (item.visibility !== 'whenFilled' || !empty);
    });
    var list = h('dl', { className: cx('kms-propertylist', props.editable && 'kms-propertylist--editable'), 'aria-label': props.label || 'Свойства записи' }, items.map(function (item) {
      var values = Array.isArray(item.value) ? item.value : [item.value];
      var empty = item.value == null || item.value === '' || (Array.isArray(item.value) && !item.value.length);
      var shown = empty ? (props.editable ? h('span', { className: 'kms-table__muted' }, 'Пусто') : renderCell(null))
        : values.map(function (value, index) { return h(Fragment, { key: index }, renderCell(value)); });
      return h(Fragment, { key: item.label },
        h('dt', null, item.icon ? h(Icon, { name: item.icon, size: 16, color: 'var(--navy)' }) : null, item.label),
        h('dd', { 'data-editing': item.editing ? 'true' : undefined },
          props.editable && !item.locked ? h(item.editHref ? 'a' : 'button', { type: item.editHref ? undefined : 'button', href: item.editHref, className: 'kms-propertylist__edit', 'aria-label': 'Изменить «' + item.label + '»',
            'aria-haspopup': 'dialog', 'aria-expanded': item.editing ? 'true' : 'false' }) : null,
          h('span', { className: 'kms-propertylist__value' }, shown),
          item.editing && props.layout !== 'phone' ? propertyPicker(item.editing) : null));
    }));
    if (!props.editable) return list;
    return h('div', { className: 'kms-propertylist__wrap' }, list,
      h(Button, { size: 'sm', variant: 'ghost', icon: 'plus', href: props.addHref, onClick: props.onAdd, className: 'kms-propertylist__add' }, 'Добавить свойство'));
  }

  // A record opened beside its database. `layout="split"` is the half-screen editable page with a resize separator (ADR 0046).
  function RecordPeek(props) {
    var id = React.useId ? React.useId() : 'kms-record-peek';
    var close = h(Button, { size: 'sm', variant: 'ghost', icon: 'close', iconOnly: true, ariaLabel: 'Закрыть боковой просмотр', href: props.closeHref, onClick: props.onClose });
    var expand = h(Button, { size: 'sm', variant: 'ghost', icon: 'externalLink', iconOnly: true, ariaLabel: 'Открыть как страницу', href: props.expandHref, onClick: props.onExpand });
    if (props.layout !== 'split') {
      return h('aside', { className: 'kms-recordpeek', 'aria-labelledby': id },
        h('header', { className: 'kms-recordpeek__head' },
          h('h2', { id: id }, h(Icon, { name: props.icon || 'card', size: 20, color: 'var(--navy)' }), props.title),
          h('div', { className: 'kms-actions' }, expand, close)),
        props.children);
    }
    var width = props.width || 50;
    var save = props.save ? SAVE_STATES[props.save] : null;
    return h('aside', { className: 'kms-recordpeek kms-recordpeek--split', 'aria-labelledby': id,
      style: props.width ? { flex: '0 0 ' + width + '%' } : undefined },
      h('div', { className: 'kms-recordpeek__resize', role: 'separator', tabIndex: 0, 'aria-orientation': 'vertical',
        'aria-label': 'Ширина бокового просмотра', 'aria-valuemin': 30, 'aria-valuemax': 70, 'aria-valuenow': width,
        'aria-valuetext': width + '% окна', 'data-active': props.resizing ? 'true' : undefined }),
      h('div', { className: 'kms-recordpeek__bar' },
        props.breadcrumbs ? h(Breadcrumbs, { items: props.breadcrumbs }) : h('span', null),
        h('div', { className: 'kms-recordpeek__tools' },
          save ? h('span', { role: 'status', className: cx('kms-savestate', 'kms-savestate--' + props.save) }, h(Icon, { name: save.icon, size: 15, strokeWidth: 1.8 }), save.text) : null,
          expand, close)),
      h('div', { className: 'kms-recordpeek__page' },
        h('h2', { id: id, className: 'kms-pagetitle kms-recordpeek__title' }, props.title),
        props.children));
  }

  function TemplateMenu(props) {
    if (props.layout === 'phone') return h(SheetMenu, { label: 'Создать запись', items: [{ icon: 'plus', label: 'Пустая запись', href: props.blankHref }, { heading: 'Шаблоны' }]
      .concat((props.items || []).map(function (item) { return { icon: 'page', label: item.name, href: item.createHref }; }))
      .concat(props.readOnly ? [] : [{ separator: true }, { icon: 'edit', label: 'Изменить шаблоны', chevron: true, href: props.editHref }, { icon: 'plus', label: 'Новый шаблон', href: props.createTemplateHref }]) });
    return h('section', { className: 'kms-menu kms-dbmenu', 'aria-label': 'Шаблоны записей' },
      h('div', { className: 'kms-dbmenu__head' }, h('h2', null, 'Создать запись')),
      h(Button, { size: 'sm', variant: 'ghost', icon: 'plus', href: props.blankHref }, 'Пустая запись'),
      h('div', { className: 'kms-menu__sep' }),
      h('p', { className: 'kms-menu__foot' }, 'Шаблоны'),
      (props.items || []).map(function (item) {
        return h('div', { key: item.name, className: 'kms-dbtemplate' },
          h(Button, { size: 'sm', variant: 'ghost', icon: 'page', href: item.createHref }, item.name),
          props.readOnly ? null : h(Button, { size: 'sm', variant: 'ghost', icon: 'edit', iconOnly: true, ariaLabel: 'Изменить шаблон «' + item.name + '»', href: item.editHref }));
      }),
      props.readOnly ? null : h(Button, { size: 'sm', variant: 'text', icon: 'plus', href: props.createTemplateHref }, 'Новый шаблон'));
  }

  // ---- Boards, board chat and dice (screen 9, ADR 0048–0050) ----

  var BOARD_TOOLS = [
    { id: 'select', icon: 'cursor', label: 'Выбор', key: 'V' },
    { id: 'text', icon: 'text', label: 'Текст', key: 'T' },
    { id: 'note', icon: 'note', label: 'Заметка', key: 'N' },
    { id: 'shape', icon: 'shape', label: 'Фигура', key: 'R' },
    { id: 'arrow', icon: 'arrowRight', label: 'Стрелка', key: 'A' },
    { id: 'image', icon: 'image', label: 'Изображение', key: 'I' },
    { id: 'page', icon: 'page', label: 'Страница или запись', key: 'P' }
  ];

  // The phone toolbar controls the camera only. A directional pad is the single-tap alternative to dragging.
  function PhoneBoardToolbar(props) {
    var [open, setOpen] = React.useState(!!props.startPanOpen);
    var directions = React.useId();
    function tool(icon, label, action, extra) {
      return h(Button, Object.assign({ variant: 'ghost', size: 'sm', icon: icon, iconOnly: true, ariaLabel: label, onClick: action }, extra));
    }
    function move(x, y) { return function () { if (props.onPan) props.onPan(x, y); }; }
    return h('div', { className: 'kms-boardtools-phone' },
      open ? h('div', { id: directions, className: 'kms-boardtools-phone__directions', role: 'group', 'aria-label': 'Перемещение по доске' },
        tool('chevronUp', 'Перейти выше', move(0, PHONE_CAMERA_STEP), { className: 'kms-boardtools-phone__up' }),
        tool('chevronLeft', 'Перейти левее', move(PHONE_CAMERA_STEP, 0)),
        tool('chevronDown', 'Перейти ниже', move(0, -PHONE_CAMERA_STEP)),
        tool('chevronRight', 'Перейти правее', move(-PHONE_CAMERA_STEP, 0))) : null,
      h('div', { className: 'kms-board__zoom kms-board__zoom--phone', role: 'group', 'aria-label': 'Перемещение и масштаб' },
        tool('move', 'Перемещение по доске', function () { setOpen(!open); }, { expanded: open, controls: open ? directions : undefined }),
        tool('minus', 'Уменьшить', props.onZoomOut),
        h('span', { ref: props.zoomRef, className: 'kms-board__zoomvalue' }, props.zoomLabel || '100 %'),
        tool('plus', 'Увеличить', props.onZoomIn),
        tool('fit', 'Показать всю доску', props.onFit)));
  }

  // The desktop board tools use one tab stop and letter shortcuts.
  function BoardToolbar(props) {
    if (props.layout === 'phone') return h(PhoneBoardToolbar, props);
    var active = props.active || 'select';
    return h('div', { role: 'toolbar', 'aria-label': 'Инструменты доски', 'aria-orientation': 'vertical', className: 'kms-boardtools' },
      BOARD_TOOLS.map(function (t) {
        var on = t.id === active;
        return h('button', { key: t.id, type: 'button', className: 'kms-boardtools__tool', 'aria-pressed': String(on), tabIndex: on ? 0 : -1,
            'aria-label': t.label, 'aria-keyshortcuts': t.key, title: t.label + ' · ' + t.key },
          h(Icon, { name: t.icon, size: 20, strokeWidth: 1.6 }));
      }));
  }

  function num(v, d) { var n = Number(v); return v === undefined || v === null || isNaN(n) ? d : n; }

  // One item on a board. Positions are in board pixels. A preview of a material the viewer cannot open
  // is replaced by the neutral `hidden` placeholder: no title, type or excerpt (ADR 0048, US-49).
  function BoardItem(props) {
    var kind = props.kind || 'note';
    var x = num(props.x, 0), y = num(props.y, 0);
    var arrowId = React.useId ? React.useId() : 'kms-ar';
    if (kind === 'arrow') {
      var x2 = num(props.x2, x + 120), y2 = num(props.y2, y);
      var left = Math.min(x, x2) - 10, top = Math.min(y, y2) - 10, w = Math.abs(x2 - x) + 20, hgt = Math.abs(y2 - y) + 20;
      return h('svg', { className: cx('kms-bitem', 'kms-bitem--arrow', props.selected && 'kms-bitem--selected'), style: { left: left, top: top, width: w, height: hgt },
          viewBox: '0 0 ' + w + ' ' + hgt, role: 'img', 'aria-label': props.label || 'Стрелка' },
        h('defs', null, h('marker', { id: arrowId, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' },
          h('path', { d: 'M0 0L10 5L0 10z', fill: 'currentColor' }))),
        h('line', { x1: x - left, y1: y - top, x2: x2 - left, y2: y2 - top, stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', markerEnd: 'url(#' + arrowId + ')' }));
    }
    var style = { left: x, top: y, width: num(props.w, 200), height: num(props.h, undefined) };
    var handles = props.selected && !props.readOnly ? ['nw', 'ne', 'sw', 'se'].map(function (c) { return h('span', { key: c, className: 'kms-bitem__handle kms-bitem__handle--' + c, 'aria-hidden': 'true' }); }) : null;
    var cls = cx('kms-bitem', 'kms-bitem--' + kind, kind === 'note' && 'kms-bitem--tone-' + (props.tone || 'amber'), kind === 'shape' && props.shape === 'ellipse' && 'kms-bitem--ellipse', props.selected && 'kms-bitem--selected');
    if (kind === 'hidden') {
      return h('div', { className: cls, style: style, role: 'note' }, h(Icon, { name: 'lock', size: 18, color: 'var(--ink-muted)' }),
        h('span', null, h('strong', null, 'Нет доступа к материалу'), h('span', null, 'Его видят участники с доступом.')), handles);
    }
    if (kind === 'page') {
      return h('a', { className: cls, style: style, href: props.href || '#' },
        h('span', { className: 'kms-bitem__kind' }, h(Icon, { name: props.icon || 'page', size: 15, color: 'var(--navy)' }), props.kindLabel || 'Страница'),
        h('span', { className: 'kms-bitem__title' }, props.title),
        props.excerpt ? h('span', { className: 'kms-bitem__excerpt' }, renderParts(props.excerpt)) : null,
        props.properties ? h('span', { className: 'kms-bitem__props' }, props.properties.map(function (p) {
          return h('span', { key: p.label }, h('span', null, p.label), ' ', renderCell(p.value));
        })) : null, handles);
    }
    if (kind === 'image') {
      return h('figure', { className: cls, style: style }, h('img', { src: props.src, alt: props.alt || '' }), props.caption ? h('figcaption', null, props.caption) : null, handles);
    }
    if (kind === 'text') return h('div', { className: cls, style: style }, h('p', null, props.text), handles);
    if (kind === 'shape') return h('div', { className: cls, style: style, role: 'img', 'aria-label': props.label || props.text || 'Фигура' }, props.text ? h('span', null, props.text) : null, handles);
    return h('div', { className: cls, style: style, role: 'note' }, h('p', null, props.text), props.author ? h('span', { className: 'kms-bitem__author' }, props.author) : null, handles);
  }

  var PHONE_CAMERA_MIN = 0.4;
  var PHONE_CAMERA_MAX = 2.5;
  var PHONE_CAMERA_STEP = 80;

  function phoneCameraScale(scale) {
    return Math.max(PHONE_CAMERA_MIN, Math.min(PHONE_CAMERA_MAX, scale));
  }

  // The camera moves the whole scene. Board items keep their original coordinates and are always read-only here.
  function PhoneBoardCanvas(props) {
    var items = props.items || [];
    var storageKey = props.cameraKey ? 'kms:preview:board-camera:' + props.cameraKey : '';
    var [initial] = React.useState(function () {
      var fallback = props.camera || {};
      try {
        var stored = storageKey ? JSON.parse(window.sessionStorage.getItem(storageKey)) : null;
        if (stored && [stored.x, stored.y, stored.scale].every(Number.isFinite)) fallback = stored;
      } catch (_) { /* Storage can be disabled in the preview. */ }
      return { x: num(fallback.x, 0), y: num(fallback.y, 0), scale: phoneCameraScale(num(fallback.scale, 1)) };
    });
    var view = React.useRef(initial);
    var viewport = React.useRef();
    var surface = React.useRef();
    var zoomText = React.useRef();
    var liveText = React.useRef();
    var points = React.useRef(new Map());
    var gesture = React.useRef();
    var moved = React.useRef(false);

    function transform(camera) {
      return 'translate3d(' + camera.x + 'px, ' + camera.y + 'px, 0) scale(' + camera.scale + ')';
    }

    function scaleLabel(scale) { return Math.round(scale * 100) + ' %'; }

    function update(camera, settle) {
      view.current = camera;
      surface.current.style.transform = transform(camera);
      if (zoomText.current) zoomText.current.textContent = scaleLabel(camera.scale);
      if (!settle) return;
      liveText.current.textContent = 'Масштаб: ' + scaleLabel(camera.scale);
      if (storageKey) {
        try { window.sessionStorage.setItem(storageKey, JSON.stringify(camera)); } catch (_) { /* Preview only. */ }
      }
    }

    // Scale around the reference point in the viewport, keeping its underlying board point stationary.
    function scaled(camera, scale, from, to) {
      var ratio = scale / camera.scale;
      return { x: to.x - (from.x - camera.x) * ratio, y: to.y - (from.y - camera.y) * ratio, scale: scale };
    }

    function zoomBy(factor) {
      var anchor = { x: viewport.current.clientWidth / 2, y: viewport.current.clientHeight / 2 };
      update(scaled(view.current, phoneCameraScale(view.current.scale * factor), anchor, anchor), true);
    }

    function fit() {
      var bounds = Array.from(surface.current.children, function (node) { return node.getBoundingClientRect(); });
      if (!bounds.length) return;
      var area = viewport.current;
      var box = area.getBoundingClientRect();
      var camera = view.current;
      var leftEdge = Math.min.apply(null, bounds.map(function (rect) { return rect.left; }));
      var topEdge = Math.min.apply(null, bounds.map(function (rect) { return rect.top; }));
      var rightEdge = Math.max.apply(null, bounds.map(function (rect) { return rect.right; }));
      var bottomEdge = Math.max.apply(null, bounds.map(function (rect) { return rect.bottom; }));
      function boardPixels(distance) { return Math.round(1000 * distance / camera.scale) / 1000; }
      var left = boardPixels(leftEdge - box.left - camera.x);
      var top = boardPixels(topEdge - box.top - camera.y);
      var width = boardPixels(rightEdge - leftEdge);
      var height = boardPixels(bottomEdge - topEdge);
      var scale = phoneCameraScale(Math.min((area.clientWidth - 32) / width, (area.clientHeight - 150) / height, 1));
      update({ x: (area.clientWidth - width * scale) / 2 - left * scale,
        y: 54 + (Math.max(0, area.clientHeight - 150) - height * scale) / 2 - top * scale, scale: scale }, true);
    }

    function pan(dx, dy) {
      var current = view.current;
      update({ x: current.x + dx, y: current.y + dy, scale: current.scale }, true);
    }

    function metrics() {
      var pair = Array.from(points.current.values());
      var box = viewport.current.getBoundingClientRect();
      var first = pair[0], second = pair[1] || first;
      return { center: { x: (first.x + second.x) / 2 - box.left, y: (first.y + second.y) / 2 - box.top },
        distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)) };
    }

    function begin(event) {
      if (event.button !== 0 || points.current.size >= 2) return;
      if (!points.current.size) moved.current = false;
      points.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      gesture.current = { camera: view.current, start: metrics() };
      if (points.current.size === 2) moved.current = true;
      // Capture on the originating element so a plain tap can still activate its card link.
      event.target.setPointerCapture(event.pointerId);
    }

    function drag(event) {
      if (!points.current.has(event.pointerId)) return;
      points.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      var current = metrics(), base = gesture.current;
      var distance = Math.hypot(current.center.x - base.start.center.x, current.center.y - base.start.center.y);
      if (!moved.current && distance < 6) return;
      moved.current = true;
      var scale = points.current.size === 2
        ? phoneCameraScale(base.camera.scale * current.distance / base.start.distance) : base.camera.scale;
      update(scaled(base.camera, scale, base.start.center, current.center), false);
    }

    function end(event) {
      if (!points.current.delete(event.pointerId)) return;
      if (points.current.size) gesture.current = { camera: view.current, start: metrics() };
      else if (moved.current) update(view.current, true);
    }

    function cancelDragClick(event) {
      if (event.detail && moved.current) {
        event.preventDefault();
        event.stopPropagation();
        moved.current = false;
      }
    }

    function keepFocusVisible(event) {
      if (!event.target.matches('a:focus-visible')) return;
      var card = event.target.getBoundingClientRect();
      var area = viewport.current.getBoundingClientRect();
      var dx = card.left < area.left + 16 ? area.left + 16 - card.left : Math.min(0, area.right - 16 - card.right);
      var dy = card.top < area.top + 54 ? area.top + 54 - card.top : Math.min(0, area.bottom - 80 - card.bottom);
      if (dx || dy) pan(dx, dy);
    }

    function keyboard(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'ArrowLeft') pan(PHONE_CAMERA_STEP, 0);
      else if (event.key === 'ArrowRight') pan(-PHONE_CAMERA_STEP, 0);
      else if (event.key === 'ArrowUp') pan(0, PHONE_CAMERA_STEP);
      else if (event.key === 'ArrowDown') pan(0, -PHONE_CAMERA_STEP);
      else if (event.key === '+' || event.key === '=') zoomBy(1.25);
      else if (event.key === '-') zoomBy(0.8);
      else if (event.key === '0') fit();
      else return;
      event.preventDefault();
    }

    var hintId = React.useId();
    return h('section', { className: 'kms-board kms-board--phone', 'aria-label': props.label || 'Доска' },
      h('div', { ref: viewport, className: 'kms-board__camera', 'data-board-camera': '', tabIndex: items.length ? 0 : undefined,
          'aria-label': 'Полотно доски', 'aria-describedby': hintId,
          onPointerDown: begin, onPointerMove: drag, onPointerUp: end, onPointerCancel: end, onLostPointerCapture: end,
          onClickCapture: cancelDragClick, onFocus: keepFocusVisible, onKeyDown: keyboard, onDragStart: function (event) { event.preventDefault(); } },
        h('p', { id: hintId, className: 'kms-vh' }, 'Стрелки перемещают вид. Плюс и минус меняют масштаб, 0 показывает всю доску.'),
        h('div', { ref: surface, className: 'kms-board__surface', style: { transform: transform(view.current) } },
          items.map(function (item, index) { return h(BoardItem, Object.assign({ key: index }, item, { readOnly: true })); }))),
      h('div', { className: 'kms-board__phone-mode' },
        h(Button, { variant: 'secondary', size: 'sm', icon: 'eye', href: props.modeHref, hasPopup: props.modeHref ? 'dialog' : undefined }, 'Только просмотр')),
      !items.length && props.emptyTitle ? h('div', { className: 'kms-board__empty' },
        h(EmptyState, { icon: 'board', title: props.emptyTitle, description: props.emptyDescription }, props.children)) : null,
      items.length ? h(BoardToolbar, { layout: 'phone', startPanOpen: props.startPanOpen, onPan: pan,
        onZoomIn: function () { zoomBy(1.25); }, onZoomOut: function () { zoomBy(0.8); }, onFit: fit, zoomRef: zoomText,
        zoomLabel: scaleLabel(view.current.scale) }) : null,
      h('span', { ref: liveText, className: 'kms-vh', role: 'status' }));
  }


  // The board surface: a dotted canvas with its items, the toolbar for editors, zoom, and the empty state.
  function BoardCanvas(props) {
    if (props.layout === 'phone') return h(PhoneBoardCanvas, props);
    var items = props.items || [];
    return h('section', { className: cx('kms-board', props.viewport && 'kms-board--viewport'), 'aria-label': props.label || 'Доска',
      style: props.viewport ? undefined : { height: num(props.height, 720) } },
      h('div', { className: 'kms-board__surface' }, items.map(function (it, i) { return h(BoardItem, Object.assign({ key: i }, it, { readOnly: props.readOnly })); })),
      props.readOnly
        ? (props.viewport ? null : h('span', { className: 'kms-board__mode' }, h(Icon, { name: 'eye', size: 15 }), props.modeLabel || 'Только просмотр'))
        : h(BoardToolbar, { active: props.tool }),
      !items.length && props.emptyTitle ? h('div', { className: 'kms-board__empty' },
        h(EmptyState, { icon: 'board', title: props.emptyTitle, description: props.emptyDescription }, props.children)) : (items.length ? props.children : null),
      h('div', { className: 'kms-board__zoom', role: 'group', 'aria-label': 'Масштаб' },
        h(Button, { variant: 'ghost', size: 'sm', icon: 'minus', iconOnly: true, ariaLabel: 'Уменьшить' }),
        h('span', { className: 'kms-board__zoomvalue' }, props.zoom || '100 %'),
        h(Button, { variant: 'ghost', size: 'sm', icon: 'plus', iconOnly: true, ariaLabel: 'Увеличить' }),
        h(Button, { variant: 'ghost', size: 'sm', icon: 'fit', iconOnly: true, ariaLabel: 'Показать всю доску' })));
  }

  // A roll: the expression, each die, the modifier and the total, in words for screen readers too.
  function RollResult(props) {
    var dice = props.dice || [];
    var mod = num(props.modifier, 0);
    var words = props.expression + ': ' + dice.join(', ') + (mod ? (mod > 0 ? ', плюс ' : ', минус ') + Math.abs(mod) : '') + ', итого ' + props.total;
    return h('div', { className: cx('kms-roll', props.size === 'lg' && 'kms-roll--lg'), role: 'group', 'aria-label': words },
      h('code', { className: 'kms-roll__expr', 'aria-hidden': 'true' }, props.expression),
      h('span', { className: 'kms-roll__dice', 'aria-hidden': 'true' }, dice.map(function (d, i) { return h('span', { key: i, className: 'kms-roll__die' }, d); }),
        mod ? h('span', { className: 'kms-roll__mod' }, (mod > 0 ? '+ ' : '− ') + Math.abs(mod)) : null),
      h('span', { className: 'kms-roll__eq', 'aria-hidden': 'true' }, '='),
      h('strong', { className: 'kms-roll__total', 'aria-hidden': 'true' }, props.total));
  }

  // The mark of a module's addition to a core surface (ADR 0049): a puzzle piece and the module's name.
  function ModuleBadge(props) {
    return h('span', { className: 'kms-modbadge' }, h(Icon, { name: 'puzzle', size: 14, strokeWidth: 1.7 }), props.children || 'Модуль НРИ');
  }

  var QUICK_DICE = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20', 'd100'];

  // The TTRPG extension of the chat composer: an expression, quick dice and «Бросить».
  function DiceComposer(props) {
    var id = React.useId();
    var input = React.useRef();
    var [expression, setExpression] = React.useState(props.expression || '');
    var error = props.error;

    React.useEffect(function () {
      if (props.focusRequest) input.current.focus();
    }, [props.focusRequest]);

    function change(value) {
      setExpression(value);
      if (props.onEdit) props.onEdit();
    }

    return h('form', { className: 'kms-ext kms-dicecomposer', 'aria-labelledby': id + '-l', onSubmit: function (event) {
      event.preventDefault();
      if (props.onRoll && !props.onRoll(expression)) input.current.focus();
    } },
      h('div', { className: 'kms-ext__head' }, h(ModuleBadge, null, props.module), h('span', { id: id + '-l', className: 'kms-ext__title' }, 'Бросок кубиков'),
        props.pinned ? h('span', { className: 'kms-dicecomposer__pinned', title: 'Закреплено в чатах пространства' }, h(Icon, { name: 'pin', size: 13 }), 'Закреплено') : null,
        props.onClose ? h(Button, { variant: 'ghost', size: 'sm', icon: 'close', iconOnly: true, ariaLabel: 'Скрыть форму броска', onClick: props.onClose }) : null),
      h('div', { className: 'kms-dicecomposer__row' },
        h('label', { htmlFor: id, className: 'kms-vh' }, 'Выражение броска'),
        h('input', { id: id, ref: input, className: cx('kms-dicecomposer__input', error && 'kms-dicecomposer__input--error'),
          value: expression, onChange: function (event) { change(event.target.value); }, placeholder: '2d20+5',
          'aria-invalid': error ? 'true' : undefined, 'aria-describedby': id + '-h', spellCheck: false, autoComplete: 'off' }),
        h(Button, { type: 'submit', icon: 'dice', size: 'sm', unavailable: !!error, hint: error ? 'Исправьте выражение.' : undefined }, 'Бросить')),
      h('div', { className: 'kms-dicecomposer__quick', role: 'group', 'aria-label': 'Выбрать кубик' },
        QUICK_DICE.map(function (d) { return h('button', { key: d, type: 'button', className: 'kms-dicecomposer__die', 'aria-label': 'Выбрать ' + d,
          onClick: function () { change('1' + d); input.current.focus(); } }, d); })),
      h('p', { id: id + '-h', className: cx('kms-dicecomposer__help', error && 'kms-dicecomposer__help--error'), role: error ? 'alert' : undefined },
        error ? h(Fragment, null, h(Icon, { name: 'warning', size: 15 }), renderParts(error)) : 'Вид NdM+K: 1d20, 2d6+3, 4d8−1.'));
  }

  // One chat message: text, or a module's roll in the extension frame.
  function ChatMessage(props) {
    var head = h('p', { className: 'kms-chatmsg__head' }, h(Avatar, { initial: (props.author || '?').charAt(0), size: 22, tone: props.you ? 'amber' : 'navy' }),
      h('strong', null, props.author), props.you ? h('span', { className: 'kms-vh' }, ' (вы)') : null, h('time', null, props.time));
    if (props.kind === 'roll') {
      return h('li', { className: 'kms-chatmsg kms-chatmsg--roll' }, head,
        h('div', { className: 'kms-ext kms-ext--message' },
          h('div', { className: 'kms-ext__head' }, h(ModuleBadge, null, props.module), h('span', { className: 'kms-ext__title' }, props.label || 'Бросок')),
          h(RollResult, { expression: props.expression, dice: props.dice, modifier: props.modifier, total: props.total })));
    }
    if (props.kind === 'event') return h('li', { className: 'kms-chatmsg kms-chatmsg--event' }, h('p', null, props.text, ' · ', h('time', null, props.time)));
    return h('li', { className: 'kms-chatmsg' }, head, h('p', { className: 'kms-chatmsg__text' }, renderParts(props.text)));
  }

  var ROLL_ERROR = 'Нужен вид NdM+K, например 2d20+5. Укажите от 1 до 100 кубиков, от 2 до 1000 граней и целый модификатор.';

  function parseRoll(expression) {
    var match = expression.trim().replace(/−/g, '-').match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    if (!match) return null;
    var count = Number(match[1]);
    var sides = Number(match[2]);
    var modifier = Number(match[3] || 0);
    if (count < 1 || count > 100 || sides < 2 || sides > 1000 || !Number.isSafeInteger(modifier)) return null;
    return { expression: match[0], count: count, sides: sides, modifier: modifier };
  }

  // Local workbench demonstration. The production service validates and rolls on the server.
  function previewRoll(expression) {
    var parsed = parseRoll(expression);
    if (!parsed) return null;
    var dice = Array.from({ length: parsed.count }, function () { return 1 + Math.floor(Math.random() * parsed.sides); });
    var total = dice.reduce(function (sum, value) { return sum + value; }, parsed.modifier);
    if (!Number.isSafeInteger(total)) return null;
    return { kind: 'roll', expression: parsed.expression, dice: dice, modifier: parsed.modifier, total: total };
  }

  // Availability belongs to the module. Visibility and pinning belong to the member using the chat.
  function ChatPanel(props) {
    var id = React.useId();
    var dice = props.dice;
    var canRoll = !!dice && !props.readOnly;
    var preferenceKey = props.preferenceKey ? 'kms:preview:dice-pin:' + props.preferenceKey : '';
    var [pinned, setPinned] = React.useState(function () {
      if (dice && dice.view === 'pinned') return true;
      if (!canRoll || !preferenceKey) return false;
      try { return window.localStorage.getItem(preferenceKey) === 'true'; } catch (_) { return false; }
    });
    var [temporary, setTemporary] = React.useState(!!dice && dice.view === 'temporary');
    var [menu, setMenu] = React.useState(!!(dice && dice.menuOpen));
    var [focusRequest, setFocusRequest] = React.useState(0);
    var phone = props.layout === 'phone';
    var conversationKey = props.conversationKey ? 'kms:preview:chat:' + props.conversationKey : '';
    var draftKey = phone && conversationKey ? conversationKey + ':draft' : '';
    var [draft, setDraft] = React.useState(function () {
      if (props.draft !== undefined) return props.draft;
      try { return draftKey ? window.sessionStorage.getItem(draftKey) || '' : ''; } catch (_) { return ''; }
    });
    var [draftError, setDraftError] = React.useState(props.draftError || '');
    var [diceError, setDiceError] = React.useState(dice && dice.error);
    var [rollsOnly, setRollsOnly] = React.useState(props.filter === 'rolls');
    var [posted, setPosted] = React.useState(function () {
      if (!conversationKey) return [];
      try { return JSON.parse(window.sessionStorage.getItem(conversationKey)) || []; } catch (_) { return []; }
    });
    var messages = (props.messages || []).concat(posted);
    var menuRef = React.useRef();
    var messageRef = React.useRef();
    var logRef = React.useRef();
    var messageCount = React.useRef(phone ? -1 : messages.length);
    var visible = canRoll && (pinned || temporary);
    var shown = rollsOnly ? messages.filter(function (m) { return m.kind === 'roll'; }) : messages;

    React.useEffect(function () {
      if (messages.length > messageCount.current && logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
      messageCount.current = messages.length;
    }, [messages.length]);

    React.useEffect(function () {
      if (!draftKey) return;
      try { window.sessionStorage.setItem(draftKey, draft); } catch (_) { /* Preview only. */ }
    }, [draftKey, draft]);

    function openDice() {
      setMenu(false);
      setTemporary(!pinned);
      setFocusRequest(function (request) { return request + 1; });
    }

    function closeDice() {
      setTemporary(false);
      setDiceError('');
      messageRef.current.focus();
    }

    function changePin() {
      var next = !pinned;
      setPinned(next);
      setMenu(false);
      setTemporary(false);
      if (preferenceKey) {
        try { window.localStorage.setItem(preferenceKey, String(next)); } catch (_) { /* Storage can be disabled in the preview. */ }
      }
      if (next) setFocusRequest(function (request) { return request + 1; });
      else {
        setDiceError('');
        messageRef.current.focus();
      }
    }

    React.useEffect(function () {
      if (!conversationKey) return;
      try { window.sessionStorage.setItem(conversationKey, JSON.stringify(posted)); } catch (_) { /* Storage can be disabled in the preview. */ }
    }, [conversationKey, posted]);

    function post(message) {
      var time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      setPosted(function (previous) { return previous.concat(Object.assign({ author: props.author || 'Вика', you: true, time: time }, message)); });
    }

    function roll(expression, showError) {
      var result = previewRoll(expression);
      if (!result) {
        showError(ROLL_ERROR);
        return false;
      }
      post(result);
      closeDice();
      return true;
    }

    function submitMessage(event) {
      event.preventDefault();
      var text = draft.trim();
      if (!text) return;
      var command = canRoll ? text.match(/^\/roll(?:\s+([\s\S]+))?$/) : null;
      if (command) {
        if (!command[1]) openDice();
        else if (!roll(command[1], setDraftError)) {
          messageRef.current.focus();
          return;
        }
      } else {
        post({ kind: 'text', text: text });
        setRollsOnly(false);
      }
      setDraft('');
      setDraftError('');
    }

    function escape(event) {
      if (event.key !== 'Escape') return;
      if (menu) {
        setMenu(false);
        menuRef.current.querySelector('button').focus();
      } else if (visible && !pinned) closeDice();
      else return;
      event.stopPropagation();
    }

    return h('aside', { className: cx('kms-chat', props.overlay && 'kms-chat--overlay', phone && 'kms-chat--phone'), 'aria-labelledby': id, onKeyDown: escape },
      h('div', { className: 'kms-chat__head' },
        h('div', null, h('h2', { id: id, className: 'kms-chat__title' }, props.title || 'Чат'),
          h('p', { className: 'kms-chat__audience' }, h(Icon, { name: props.private ? 'lock' : 'users', size: 14 }), props.audience || 'Все, кто может открыть доску')),
        h('div', { className: 'kms-chat__actions' },
          canRoll ? h('div', { className: 'kms-chat__options', ref: menuRef },
            h(Button, { variant: 'ghost', size: 'sm', icon: 'dots', iconOnly: true, ariaLabel: 'Меню чата',
              controls: menu ? id + '-options' : undefined, expanded: menu, onClick: function () { setMenu(!menu); } }),
            menu ? h('div', { id: id + '-options', className: 'kms-menu kms-chat__menu', role: 'group', 'aria-label': 'Действия в чате' },
              h(Button, { variant: 'ghost', size: 'sm', icon: 'dice', onClick: openDice },
                'Открыть бросок кубиков', h('kbd', null, '/roll')),
              h(Button, { variant: 'ghost', size: 'sm', icon: 'pin', onClick: changePin },
                pinned ? 'Открепить в чатах пространства' : 'Закрепить в чатах пространства')) : null) : null,
          h(Button, { variant: 'ghost', size: 'sm', icon: 'close', iconOnly: true, ariaLabel: 'Закрыть чат', href: props.closeHref }))),
      dice ? h('div', { className: 'kms-chat__filter', role: 'group', 'aria-label': 'Показать в чате' },
        h('button', { type: 'button', 'aria-pressed': !rollsOnly, onClick: function () { setRollsOnly(false); } }, 'Все сообщения'),
        h('button', { type: 'button', 'aria-pressed': rollsOnly, onClick: function () { setRollsOnly(true); } }, h(Icon, { name: 'dice', size: 14 }), 'Только броски')) : null,
      shown.length ? h('ol', { ref: logRef, className: 'kms-chat__log', role: 'log', 'aria-label': rollsOnly ? 'Броски' : 'Сообщения' },
        shown.map(function (m, i) { return h(ChatMessage, Object.assign({ key: i }, m)); }))
        : h('div', { className: 'kms-chat__log' }, h(EmptyState, { icon: rollsOnly ? 'dice' : 'chat',
          title: rollsOnly ? 'Бросков пока нет' : (props.emptyTitle || 'Сообщений пока нет'),
          description: rollsOnly ? undefined : (props.emptyDescription || 'Напишите первым. Сообщения видят все, кто может открыть доску.') })),
      h('div', { className: 'kms-chat__composer' },
        visible ? h(DiceComposer, Object.assign({}, dice, { error: diceError, pinned: pinned, focusRequest: focusRequest,
          onClose: pinned ? undefined : closeDice, onEdit: function () { setDiceError(''); },
          onRoll: function (expression) { return roll(expression, setDiceError); } })) : null,
        props.readOnly ? h('p', { className: 'kms-note' }, props.readOnlyNote || 'Писать в чат могут участники с доступом к доске.')
          : h('form', { className: 'kms-chat__write', onSubmit: submitMessage },
            h('div', { className: 'kms-chat__draft' },
              h('label', { htmlFor: id + '-m', className: 'kms-vh' }, 'Сообщение'),
              h('textarea', { id: id + '-m', ref: messageRef, className: cx('kms-chat__input', draftError && 'kms-chat__input--error'),
                rows: 2, placeholder: 'Сообщение в чат доски', value: draft,
                'aria-invalid': draftError ? 'true' : undefined, 'aria-describedby': draftError ? id + '-error' : undefined,
                onChange: function (event) { setDraft(event.target.value); setDraftError(''); },
                onKeyDown: function (event) {
                  if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) submitMessage(event);
                } }),
              draftError ? h('p', { id: id + '-error', className: 'kms-dicecomposer__help kms-dicecomposer__help--error', role: 'alert' }, draftError) : null),
            h(Button, { type: 'submit', icon: 'send', iconOnly: true, ariaLabel: 'Отправить' }))));
  }

  // A dice block on a page (ADR 0050): label, expression, last result and the block's own history.
  function DiceBlock(props) {
    var id = React.useId ? React.useId() : 'kms-dk';
    var phone = props.layout === 'phone';
    var key = phone && props.blockKey ? 'kms:preview:page-dice:' + props.blockKey : '';
    var [stored] = React.useState(function () {
      try { return key ? JSON.parse(window.sessionStorage.getItem(key)) : null; } catch (_) { return null; }
    });
    var [label, setLabel] = React.useState(!props.error && stored ? stored.label : props.label);
    var [expression, setExpression] = React.useState(!props.error && stored ? stored.expression : props.expression);
    var [error, setError] = React.useState(props.error);
    var [labelError, setLabelError] = React.useState('');
    var [rolled, setRolled] = React.useState(stored ? stored.rolled : []);
    var last = rolled[0] || props.last;
    var history = phone ? rolled.concat(props.history || []).slice(0, 5) : (props.history || []);

    function persist(nextLabel, nextExpression, nextRolls) {
      if (!key) return;
      try {
        window.sessionStorage.setItem(key, JSON.stringify({ label: nextLabel, expression: nextExpression, rolled: nextRolls }));
      } catch (_) { /* Preview only. */ }
    }

    function expressionError(value) {
      if (parseRoll(value)) return '';
      return /[+−-]$/.test(value.trim()) ? 'После знака нужно целое число, например 1d8+3.' : ROLL_ERROR;
    }

    function save(event) {
      var invalid = expressionError(expression);
      var missing = label.trim() ? '' : 'Введите название блока.';
      if (invalid || missing) {
        event.preventDefault();
        event.stopPropagation();
        setError(invalid);
        setLabelError(missing);
        return;
      }
      persist(label.trim(), expression.trim(), rolled);
    }

    function roll() {
      var result = previewRoll(expression);
      if (!result) return;
      var time = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
      var entry = Object.assign({ author: props.author || 'Вика', time: time }, result);
      var next = [entry].concat(rolled).slice(0, 5);
      setRolled(next);
      persist(label, expression, next);
    }

    var editActions = phone && props.editing && props.saveHref;
    if (phone && props.onlyIfConfigured && !stored) return null;
    return h('section', { className: cx('kms-diceblock', props.editing && 'kms-diceblock--editing', phone && 'kms-diceblock--phone'), 'aria-labelledby': id },
      h('div', { className: 'kms-ext__head' }, h(ModuleBadge, null, props.module), h('span', { className: 'kms-ext__title' }, 'Бросок кубиков')),
      props.editing
        ? h('div', { className: 'kms-diceblock__fields' },
            h('h3', { id: id, className: 'kms-vh' }, label),
            h(Field, { label: 'Название', value: label, error: labelError || undefined,
              onChange: phone ? function (event) {
                setLabel(event.target.value);
                if (labelError && event.target.value.trim()) setLabelError('');
              } : undefined }),
            h(Field, { label: 'Выражение', value: expression, error: error, hint: error ? undefined : 'Вид NdM+K, например 1d20+5.',
              onChange: phone ? function (event) {
                setExpression(event.target.value);
                if (error) setError(expressionError(event.target.value));
              } : undefined }))
        : h('div', { className: 'kms-diceblock__title' }, h('h3', { id: id }, label), h('code', null, expression)),
      editActions ? h('div', { className: 'kms-diceblock__actions' },
        h(Button, { icon: 'check', href: error || labelError ? undefined : props.saveHref,
          unavailable: !!(error || labelError), onClick: error || labelError ? undefined : save }, 'Сохранить блок'),
        h(Button, { variant: 'secondary', href: props.cancelHref }, 'Отменить')) : null,
      h('div', { className: 'kms-diceblock__roll' },
        phone && props.editing ? null : h(Button, { icon: 'dice', unavailable: !!props.error,
          hint: props.error ? 'Исправьте выражение, чтобы бросить.' : undefined,
          onClick: phone && !props.error ? roll : undefined }, 'Бросить'),
        phone && props.editHref ? h(Button, { variant: 'secondary', icon: 'edit', href: props.editHref }, 'Изменить блок') : null,
        last ? h('div', { className: 'kms-diceblock__last', role: phone ? 'status' : undefined }, h(RollResult, { expression: last.expression || props.expression, dice: last.dice, modifier: last.modifier, total: last.total, size: 'lg' }),
          h('p', { className: 'kms-diceblock__meta' }, last.author + ' · ' + last.time))
          : phone && props.editing ? null
            : h('p', { className: 'kms-note' }, props.error ? 'Бросок станет доступен, когда выражение будет исправлено.' : 'Ещё не бросали.')),
      history.length ? h('div', { className: 'kms-diceblock__history' }, h('h4', null, 'История'),
        h('ol', null, history.map(function (r, i) {
          return h('li', { key: i }, h('span', null, r.author + ' · ' + r.time), h('code', null, r.expression), h('strong', null, r.total));
        }))) : null);
  }

  window.Kms = {
    BoardCanvas: BoardCanvas, BoardToolbar: BoardToolbar, BoardItem: BoardItem, RollResult: RollResult, ModuleBadge: ModuleBadge, DiceComposer: DiceComposer, ChatMessage: ChatMessage, ChatPanel: ChatPanel, DiceBlock: DiceBlock,
    FilterBuilder: FilterBuilder, PropertyMenu: PropertyMenu, RecordPeek: RecordPeek, PropertyList: PropertyList, TemplateMenu: TemplateMenu,
    SettingsWindow: SettingsWindow, SettingRow: SettingRow, MemberList: MemberList, AiConnection: AiConnection, SourceVersionList: SourceVersionList,
    Field: Field, AudienceChoice: AudienceChoice, Stepper: Stepper, FieldMapping: FieldMapping, ImportReport: ImportReport, TaskProgress: TaskProgress, PdfViewer: PdfViewer, FragmentActions: FragmentActions, AudioPlayer: AudioPlayer, TranscriptTable: TranscriptTable, RecapDraft: RecapDraft,
    GoogleButton: GoogleButton, AuthCard: AuthCard, WorkspaceList: WorkspaceList, FileState: FileState, FileAccess: FileAccess,
    FileTable: FileTable, FilePeek: FilePeek, Dropzone: Dropzone, UploadQueue: UploadQueue, Dialog: Dialog, DeviceStatus: DeviceStatus,
    ModeChoice: ModeChoice, PairingCode: PairingCode, PagePicker: PagePicker, HelperWindow: HelperWindow, CodeField: CodeField, DeviceList: DeviceList, JobProgress: JobProgress,
    Root: Root, Icon: Icon, Button: Button, SplitButton: SplitButton, Chip: Chip, RelationChip: RelationChip, Select: Select,
    Avatar: Avatar, Person: Person, WorkspaceHeading: WorkspaceHeading, WorkspaceMenu: WorkspaceMenu, SearchField: SearchField, Sidebar: Sidebar, NavGroup: NavGroup,
    NavItem: NavItem, SidebarFooter: SidebarFooter, AccountMenu: AccountMenu, HomeIntro: HomeIntro, Widget: Widget, WidgetActionsMenu: WidgetActionsMenu,
    CallNumberList: CallNumberList, RecordCard: RecordCard, DataTable: DataTable, PinnedLinks: PinnedLinks, PagePreview: PagePreview,
    EditBar: EditBar, StatusLine: StatusLine, AddWidgetPanel: AddWidgetPanel, EmptyState: EmptyState, Skeleton: Skeleton,
    ConfirmDialog: ConfirmDialog, SearchResult: SearchResult, SearchResults: SearchResults, SearchSummary: SearchSummary,
    SearchFilters: SearchFilters, Notice: Notice,
    Breadcrumbs: Breadcrumbs, PageHeader: PageHeader, Block: Block, QuoteBlock: QuoteBlock, RoleMenu: RoleMenu, Attachment: Attachment,
    ChildPages: ChildPages, LinkedView: LinkedView, Backlinks: Backlinks, BlockMenu: BlockMenu, InsertMenu: InsertMenu,
    AccessPanel: AccessPanel, BlockAccessPopover: BlockAccessPopover, MobileBar: MobileBar, MobileDrawer: MobileDrawer, BottomSheet: BottomSheet, SheetActions: SheetActions, SheetMenu: SheetMenu, KeyboardBar: KeyboardBar, iconNames: Object.keys(PATHS), widgetKinds: WIDGET_KINDS
  };
})();
