/* @ds-bundle: {"format":4,"namespace":"Kms","components":[{"name":"Root"},{"name":"Icon"},{"name":"Button"},{"name":"SplitButton"},{"name":"Chip"},{"name":"RelationChip"},{"name":"ChoicePicker"},{"name":"Select"},{"name":"Avatar"},{"name":"Person"},{"name":"WorkspaceHeading"},{"name":"WorkspaceMenu"},{"name":"SearchField"},{"name":"Sidebar"},{"name":"SidebarFooter"},{"name":"NavGroup"},{"name":"NavItem"},{"name":"AccountMenu"},{"name":"HomeIntro"},{"name":"Widget"},{"name":"WidgetActionsMenu"},{"name":"CallNumberList"},{"name":"RecordCard"},{"name":"DataTable"},{"name":"PinnedLinks"},{"name":"PagePreview"},{"name":"EditBar"},{"name":"StatusLine"},{"name":"Toast"},{"name":"PresetPicker"},{"name":"AddWidgetPanel"},{"name":"EmptyState"},{"name":"Skeleton"},{"name":"ConfirmDialog"},{"name":"SearchSummary"},{"name":"SearchFilters"},{"name":"SearchResult"},{"name":"SearchResults"},{"name":"Notice"},{"name":"Breadcrumbs"},{"name":"PageHeader"},{"name":"Block"},{"name":"QuoteBlock"},{"name":"RoleMenu"},{"name":"Attachment"},{"name":"ChildPages"},{"name":"LinkedView"},{"name":"Backlinks"},{"name":"BlockMenu"},{"name":"InsertMenu"},{"name":"AccessPanel"},{"name":"BlockAccessPopover"},{"name":"MobileBar"},{"name":"MobileDrawer"},{"name":"BottomSheet"},{"name":"SheetActions"},{"name":"SheetMenu"},{"name":"KeyboardBar"},{"name":"GoogleButton"},{"name":"AuthCard"},{"name":"WorkspaceList"},{"name":"FileState"},{"name":"FileAccess"},{"name":"FileTable"},{"name":"FilePeek"},{"name":"Dropzone"},{"name":"UploadQueue"},{"name":"Dialog"},{"name":"DeviceStatus"},{"name":"ModeChoice"},{"name":"PairingCode"},{"name":"HelperWindow"},{"name":"CodeField"},{"name":"DeviceList"},{"name":"JobProgress"},{"name":"PagePicker"},{"name":"Field"},{"name":"AudienceChoice"},{"name":"Stepper"},{"name":"FieldMapping"},{"name":"ImportReport"},{"name":"TaskProgress"},{"name":"PdfViewer"},{"name":"FragmentActions"},{"name":"AudioPlayer"},{"name":"TranscriptTable"},{"name":"RecapDraft"},{"name":"SettingsWindow"},{"name":"SettingRow"},{"name":"MemberList"},{"name":"AiConnection"},{"name":"SourceVersionList"},{"name":"FilterBuilder"},{"name":"PropertyMenu"},{"name":"RecordPeek"},{"name":"PropertyList"},{"name":"TemplateMenu"},{"name":"BoardCanvas"},{"name":"BoardToolbar"},{"name":"BoardItem"},{"name":"RollResult"},{"name":"ModuleBadge"},{"name":"DiceComposer"},{"name":"ChatMessage"},{"name":"ChatPanel"},{"name":"DiceBlock"}]} */
(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // canvas-react:react
  var require_react = __commonJS({
    "canvas-react:react"(exports, module) {
      module.exports = window.React;
    }
  });

  // packages/ui/src/index.ts
  var src_exports = {};
  __export(src_exports, {
    AccessPanel: () => AccessPanel,
    AccountMenu: () => AccountMenu,
    AddWidgetPanel: () => AddWidgetPanel,
    AiConnection: () => AiConnection,
    Attachment: () => Attachment,
    AudienceChoice: () => AudienceChoice,
    AudioPlayer: () => AudioPlayer,
    AuthCard: () => AuthCard,
    Avatar: () => Avatar,
    Backlinks: () => Backlinks,
    Block: () => Block,
    BlockAccessPopover: () => BlockAccessPopover,
    BlockMenu: () => BlockMenu,
    BoardCanvas: () => BoardCanvas,
    BoardItem: () => BoardItem,
    BoardToolbar: () => BoardToolbar,
    BottomSheet: () => BottomSheet,
    Breadcrumbs: () => Breadcrumbs,
    Button: () => Button,
    CallNumberList: () => CallNumberList,
    ChatMessage: () => ChatMessage,
    ChatPanel: () => ChatPanel,
    ChildPages: () => ChildPages,
    Chip: () => Chip,
    ChoicePicker: () => ChoicePicker,
    CodeField: () => CodeField,
    ConfirmDialog: () => ConfirmDialog,
    DataTable: () => DataTable,
    DeviceList: () => DeviceList,
    DeviceStatus: () => DeviceStatus,
    Dialog: () => Dialog,
    DiceBlock: () => DiceBlock,
    DiceComposer: () => DiceComposer,
    Dropzone: () => Dropzone,
    EditBar: () => EditBar,
    EmptyState: () => EmptyState,
    Field: () => Field,
    FieldMapping: () => FieldMapping,
    FileAccess: () => FileAccess,
    FilePeek: () => FilePeek,
    FileState: () => FileState,
    FileTable: () => FileTable,
    FilterBuilder: () => FilterBuilder,
    FragmentActions: () => FragmentActions,
    GoogleButton: () => GoogleButton,
    HelperWindow: () => HelperWindow,
    HomeIntro: () => HomeIntro,
    Icon: () => Icon,
    ImportReport: () => ImportReport,
    InsertMenu: () => InsertMenu,
    JobProgress: () => JobProgress,
    KeyboardBar: () => KeyboardBar,
    LinkedView: () => LinkedView,
    MemberList: () => MemberList,
    MobileBar: () => MobileBar,
    MobileDrawer: () => MobileDrawer,
    ModeChoice: () => ModeChoice,
    ModuleBadge: () => ModuleBadge,
    NavGroup: () => NavGroup,
    NavItem: () => NavItem,
    Notice: () => Notice,
    PageHeader: () => PageHeader,
    PagePicker: () => PagePicker,
    PagePreview: () => PagePreview,
    PairingCode: () => PairingCode,
    PdfViewer: () => PdfViewer,
    Person: () => Person,
    PinnedLinks: () => PinnedLinks,
    PresetPicker: () => PresetPicker,
    PropertyList: () => PropertyList,
    PropertyMenu: () => PropertyMenu,
    QuoteBlock: () => QuoteBlock,
    RecapDraft: () => RecapDraft,
    RecordCard: () => RecordCard,
    RecordPeek: () => RecordPeek,
    RelationChip: () => RelationChip,
    RoleMenu: () => RoleMenu,
    RollResult: () => RollResult,
    Root: () => Root,
    SearchField: () => SearchField,
    SearchFilters: () => SearchFilters,
    SearchResult: () => SearchResult,
    SearchResults: () => SearchResults,
    SearchSummary: () => SearchSummary,
    Select: () => Select,
    SettingRow: () => SettingRow,
    SettingsWindow: () => SettingsWindow,
    SheetActions: () => SheetActions,
    SheetMenu: () => SheetMenu,
    Sidebar: () => Sidebar,
    SidebarFooter: () => SidebarFooter,
    Skeleton: () => Skeleton,
    SourceVersionList: () => SourceVersionList,
    SplitButton: () => SplitButton,
    StatusLine: () => StatusLine,
    Stepper: () => Stepper,
    TaskProgress: () => TaskProgress,
    TemplateMenu: () => TemplateMenu,
    Toast: () => Toast,
    TranscriptTable: () => TranscriptTable,
    UploadQueue: () => UploadQueue,
    Widget: () => Widget,
    WidgetActionsMenu: () => WidgetActionsMenu,
    WorkspaceHeading: () => WorkspaceHeading,
    WorkspaceList: () => WorkspaceList,
    WorkspaceMenu: () => WorkspaceMenu,
    iconNames: () => iconNames,
    widgetKinds: () => widgetKinds
  });

  // packages/ui/src/lib/react.ts
  var React = __toESM(require_react(), 1);
  var h = React.createElement;
  var Fragment2 = React.Fragment;
  function cx(...classes) {
    return classes.filter(Boolean).join(" ");
  }
  function inertAttribute(inert) {
    if (!inert) return void 0;
    return React.version.startsWith("18.") ? "" : true;
  }

  // packages/ui/src/Root/index.tsx
  function Root(props) {
    return h(
      "div",
      {
        className: cx("kms-root", props.className),
        style: props.style,
        inert: inertAttribute(props.inert),
        "aria-hidden": props.inert ? "true" : void 0
      },
      props.children
    );
  }

  // packages/ui/src/Icon/index.tsx
  var PATHS = {
    home: "M4 11l8-7 8 7 M6 9.5V20h12V9.5",
    page: "M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z M14 3v5h5 M8.5 13h7 M8.5 17h4.5",
    database: "M4 5h16v14H4z M4 10h16 M10 10v9",
    board: "M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z",
    lock: "M6 11h12v10H6z M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11",
    folder: "M3.5 7.5A1.5 1.5 0 0 1 5 6h4.5l2 2H19a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z",
    files: "M8 3h7l4 4v11H8z M15 3v4h4 M5 7v14h11",
    pdf: "M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z M14 3v5h5 M8.5 16.5v-4h1.5a1.2 1.2 0 0 1 0 2.4H8.5",
    plus: "M12 5v14 M5 12h14",
    search: "M5 11a6 6 0 1 0 12 0a6 6 0 1 0-12 0 M15.5 15.5L20 20",
    chevronDown: "M6 9l6 6 6-6",
    chevronUp: "M6 15l6-6 6 6",
    cursor: "M6 3l12 7-5.5 1.5L10 17z",
    note: "M5 4h14v10l-6 6H5z M13 20v-6h6",
    shape: "M4 4h9v9H4z M14 17a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0",
    arrowRight: "M4 12h15 M13 6l6 6-6 6",
    minus: "M5 12h14",
    fit: "M4 9V4h5 M15 4h5v5 M20 15v5h-5 M9 20H4v-5",
    send: "M4 12l16-8-5 16-3-7z M12 13l8-9",
    chat: "M4 5h16v11H10l-5 4v-4H4z",
    move: "M12 3v18 M3 12h18 M9 6l3-3 3 3 M9 18l3 3 3-3 M6 9l-3 3 3 3 M18 9l3 3-3 3",
    puzzle: "M9 4a2 2 0 1 1 4 0v1h4v4h1a2 2 0 1 1 0 4h-1v5H13v-1a2 2 0 1 0-4 0v1H5v-5h1a2 2 0 1 0 0-4H5V5h4z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
    chevronUpDown: "M8 10l4-4 4 4 M8 14l4 4 4-4",
    chevronRight: "M9 6l6 6-6 6",
    settings: "M4 7h9 M17 7h3 M15 5v4 M4 17h3 M11 17h9 M9 15v4",
    layout: "M4 4h7v7H4z M13 4h7v4h-7z M13 10h7v10h-7z M4 13h7v7H4z",
    grip: "M9 6h.01 M15 6h.01 M9 12h.01 M15 12h.01 M9 18h.01 M15 18h.01",
    dots: "M6 12h.01 M12 12h.01 M18 12h.01",
    close: "M6 6l12 12 M18 6L6 18",
    arrowUp: "M12 19V5 M6 11l6-6 6 6",
    arrowDown: "M12 5v14 M6 13l6 6 6-6",
    check: "M5 12.5l4.5 4.5L19 7.5",
    undo: "M9 7L4 12l5 5 M4 12h11a5 5 0 0 1 0 10h-2",
    user: "M8 8a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M4.5 20.5c1.4-3.6 4.2-5.5 7.5-5.5s6.1 1.9 7.5 5.5",
    logout: "M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h10",
    clock: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M12 7.5V12l3 2",
    card: "M4 5h16v14H4z M7.5 9h5 M7.5 12.5h9 M7.5 15.5h6",
    pin: "M9 4h6 M10 4v6l-3 4h10l-3-4V4 M12 14v6",
    calendar: "M4 6h16v14H4z M4 10h16 M8.5 3.5v4 M15.5 3.5v4",
    filter: "M4 6h16 M7 12h10 M10 18h4",
    dice: "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M8 8h.01 M12 12h.01 M16 16h.01",
    number: "M9 4L7 20 M17 4l-2 16 M4 9h16 M3 15h16",
    eyeOff: "M3 3l18 18 M10 10a3 3 0 0 0 4 4 M6 6a16 16 0 0 0-4 6s4 6 10 6c2 0 4-.7 5-1.5 M9 6.5c1-.3 2-.5 3-.5 6 0 10 6 10 6s-1 2-2.5 3",
    trash: "M5 7h14 M10 7V4.5h4V7 M7 7l1 13h8l1-13",
    warning: "M12 4l9 16H3z M12 10v4.5 M12 17.5h.01",
    relation: "M7 17L17 7 M9 7h8v8",
    text: "M5 6h14 M12 6v13",
    select: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18 M8.5 10.5l3.5 3.5 3.5-3.5",
    sidebarCollapse: "M4 5h16v14H4z M9.5 5v14 M16 10l-2 2 2 2",
    sidebarExpand: "M4 5h16v14H4z M9.5 5v14 M14 10l2 2-2 2",
    externalLink: "M14 4h6v6 M20 4l-9 9 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5",
    comment: "M4 5h16v11H9.5L5 20v-4H4z",
    audio: "M4 12h1.5 M8 8.5v7 M12 5v14 M16 8v8 M20 11v2",
    refresh: "M19.5 12a7.5 7.5 0 1 1-2.2-5.3 M19.5 4.5v4h-4",
    translate: "M4 5.5h8 M8 3.5v2 M10.5 5.5c-.6 3.4-2.7 6.2-6 7.5 M6 8.5c1 2 2.6 3.6 4.5 4.5 M13 20.5l3.8-9 3.7 9 M14.4 17.3h4.9",
    quote: "M5 7h5v5c0 3-1.5 5-4.5 6 M14 7h5v5c0 3-1.5 5-4.5 6",
    paperclip: "M19 11.5l-7.1 7.1a4.5 4.5 0 0 1-6.4-6.4l7.8-7.8a3 3 0 0 1 4.2 4.2l-7.8 7.8a1.5 1.5 0 0 1-2.1-2.1l7.1-7.1",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    heading: "M6 5v14 M17 5v14 M6 12h11",
    list: "M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01",
    listOrdered: "M10 6h10 M10 12h10 M10 18h10 M4 5l1.5-1v5 M3.5 14.5a1.5 1.5 0 0 1 3 0c0 1-3 2-3 3.5h3",
    users: "M5 8a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M2.5 19c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5 M15 5.2a3 3 0 0 1 0 5.6 M16.5 14.7c2.2.4 3.8 1.9 4.5 4.3",
    menu: "M4 7h16 M4 12h16 M4 17h16",
    copy: "M8 8h11v12H8z M5 16V4h11",
    cloudOff: "M3 3l18 18 M9.5 6.3A5.5 5.5 0 0 1 17.6 10a4 4 0 0 1 2.6 6.8 M6.6 9.4A4.5 4.5 0 0 0 7 18.5h9.5",
    upload: "M12 16V4 M7 9l5-5 5 5 M5 20h14",
    download: "M12 4v12 M7 11l5 5 5-5 M5 20h14",
    monitor: "M3 5h18v11H3z M9 20h6 M12 16v4",
    server: "M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01",
    image: "M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4 M15 9.5h.01",
    mail: "M4 6h16v12H4z M4 7.5l8 6 8-6",
    google: "M20 12.3h-8 M20 12.3a8 8 0 1 1-2.4-5.8",
    key: "M4 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0 M11 12.5L20 4 M16.5 7.5l2.5 2.5 M14 10l2 2",
    play: "M8 5.5v13l10.5-6.5z",
    pause: "M8 5.5v13 M16 5.5v13",
    chevronLeft: "M15 6l-6 6 6 6",
    unlink: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-3.3-6.8 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 3.3 6.8 M4 4l16 16"
  };
  var iconNames = Object.keys(PATHS);
  var DOT_ICONS = { grip: 2.6, dots: 2.6 };
  function Icon(props) {
    var size = props.size || 18;
    var d = PATHS[props.name] || PATHS.page;
    var label = props.label;
    return /* @__PURE__ */ h(
      "svg",
      {
        className: cx("kms-icon", props.className),
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: props.color || "currentColor",
        strokeWidth: props.strokeWidth || DOT_ICONS[props.name] || 1.6,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": label ? void 0 : "true",
        role: label ? "img" : void 0,
        "aria-label": label,
        style: props.style
      },
      /* @__PURE__ */ h("path", { d })
    );
  }

  // packages/ui/src/Button/index.tsx
  var React2 = __toESM(require_react(), 1);
  function Button(props) {
    const [hintDismissed, setHintDismissed] = React2.useState(false);
    var hintId = React2.useId ? React2.useId() : "kms-hint";
    var variant = props.variant || "primary";
    var cls = cx(
      "kms-btn",
      "kms-btn--" + variant,
      props.tone === "danger" && "kms-btn--ghost-danger",
      props.size && "kms-btn--" + props.size,
      props.unavailable && "kms-btn--unavailable",
      props.className
    );
    var content = /* @__PURE__ */ h(Fragment2, null, props.icon ? /* @__PURE__ */ h(Icon, { name: props.icon, size: variant === "ghost" ? 18 : 16 }) : null, props.iconOnly ? null : props.children);
    var common = {
      className: cls,
      style: props.style,
      "aria-label": props.ariaLabel || props["aria-label"],
      "aria-haspopup": props.hasPopup,
      "aria-expanded": props.expanded,
      "aria-pressed": props.pressed,
      "aria-controls": props.controls,
      tabIndex: props.tabIndex,
      onClick: props.onClick,
      "aria-disabled": props.unavailable ? "true" : void 0,
      "aria-describedby": props.hint ? hintId : void 0
    };
    var el = props.href ? h(
      "a",
      Object.assign(
        {
          href: props.href,
          target: props.target,
          rel: props.target ? "noopener noreferrer" : void 0
        },
        common
      ),
      content
    ) : h(
      "button",
      Object.assign(
        { type: props.type || "button", disabled: props.disabled, ref: props.ref },
        common
      ),
      content
    );
    if (!props.hint) return el;
    return /* @__PURE__ */ h(
      "span",
      {
        className: cx(
          "kms-hint",
          props.hintOpen && "kms-hint--open",
          hintDismissed && "kms-hint--dismissed"
        ),
        onPointerEnter: () => setHintDismissed(false),
        onFocus: () => setHintDismissed(false),
        onKeyDown: (event) => {
          if (event.key === "Escape" && !hintDismissed) {
            event.stopPropagation();
            setHintDismissed(true);
          }
        }
      },
      el,
      /* @__PURE__ */ h("span", { id: hintId, role: "tooltip", className: "kms-hint__bubble" }, props.hint)
    );
  }

  // packages/ui/src/SplitButton/index.tsx
  function SplitButton(props) {
    return /* @__PURE__ */ h("div", { className: "kms-split" }, /* @__PURE__ */ h(Button, { size: "sm", href: props.href, onClick: props.onClick }, props.children || "\u041D\u043E\u0432\u0430\u044F"), /* @__PURE__ */ h(
      Button,
      {
        size: "sm",
        icon: "chevronDown",
        iconOnly: true,
        hasPopup: "menu",
        href: props.menuHref,
        onClick: props.onMenu,
        expanded: props.expanded,
        ariaLabel: props.menuLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0438\u0437 \u0448\u0430\u0431\u043B\u043E\u043D\u0430"
      }
    ));
  }

  // packages/ui/src/Chip/index.tsx
  function Chip(props) {
    return /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: cx("kms-chip", props.active && "kms-chip--active"),
        "aria-pressed": props.active,
        onClick: props.onClick
      },
      props.icon ? /* @__PURE__ */ h(Icon, { name: props.icon, size: 15 }) : null,
      props.children
    );
  }

  // packages/ui/src/RelationChip/index.tsx
  function RelationChip(props) {
    var full = typeof props.children === "string" ? props.children : void 0;
    var inner = /* @__PURE__ */ h(Fragment2, null, /* @__PURE__ */ h(Icon, { name: "relation", size: 12, strokeWidth: 2 }), /* @__PURE__ */ h("span", { className: "kms-relation__text" }, props.children));
    return props.href === null ? /* @__PURE__ */ h("span", { className: "kms-relation", title: full }, inner) : /* @__PURE__ */ h("a", { className: "kms-relation", href: props.href || "#", title: full }, inner);
  }

  // packages/ui/src/ChoicePicker/index.tsx
  var React3 = __toESM(require_react(), 1);

  // packages/ui/src/Select/index.tsx
  function Select(props) {
    return /* @__PURE__ */ h("span", { className: cx("kms-select", "kms-select--" + (props.tone || "neutral")) }, props.children);
  }

  // packages/ui/src/ChoicePicker/index.tsx
  var palette = [
    ["neutral", "\u0421\u0435\u0440\u044B\u0439"],
    ["info", "\u0421\u0438\u043D\u0438\u0439"],
    ["success", "\u0417\u0435\u043B\u0451\u043D\u044B\u0439"],
    ["amber", "\u0416\u0451\u043B\u0442\u044B\u0439"],
    ["danger", "\u041A\u043E\u0440\u0430\u043B\u043B\u043E\u0432\u044B\u0439"],
    ["sand", "\u041F\u0435\u0441\u043E\u0447\u043D\u044B\u0439"]
  ];
  function ChoicePicker({
    label,
    options,
    value,
    multiple,
    onChange,
    onConfigure,
    onDismiss,
    canCreate = true,
    placeholder = "\u041D\u0430\u0439\u0442\u0438 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0442\u044C\u2026",
    autoFocus = true,
    validate
  }) {
    const input = React3.useRef(null);
    const root = React3.useRef(null);
    const id = React3.useId();
    const [query, setQuery] = React3.useState("");
    const [cursor, setCursor] = React3.useState(0);
    const [menu, setMenu] = React3.useState();
    const [drag, setDrag] = React3.useState();
    const [target, setTarget] = React3.useState();
    const [busy, setBusy] = React3.useState(false);
    const [error, setError] = React3.useState("");
    const typed = query.trim();
    const normalized = typed.toLocaleLowerCase();
    const matches = options.filter((o) => o.label.toLocaleLowerCase().includes(normalized));
    const exact = matches.find((o) => o.label.toLocaleLowerCase() === normalized);
    const visible = exact ? [exact, ...matches.filter((option) => option !== exact)] : matches;
    const invalid = typed && !exact && canCreate ? validate?.(typed) : void 0;
    const create = !!typed && canCreate && !invalid && !exact;
    const count = visible.length + Number(create);
    const active = Math.max(0, Math.min(cursor, count - 1));
    const configurable = !!onConfigure && !typed;
    function filter(text) {
      setQuery(text);
      setCursor(0);
      setMenu(void 0);
      setError("");
    }
    React3.useEffect(() => {
      root.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: "nearest" });
    }, [active, query]);
    async function run(action, close = false) {
      if (busy) return;
      setBusy(true);
      setError("");
      try {
        await action();
        filter("");
        if (close) onDismiss?.();
        else input.current?.focus();
      } catch {
        setError("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C. \u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435 \u043F\u043E\u043F\u044B\u0442\u043A\u0443.");
      } finally {
        setBusy(false);
      }
    }
    function choose(name, remove = false) {
      const next = remove || multiple && value.includes(name) ? value.filter((v) => v !== name) : multiple ? [...value, name] : [name];
      void run(() => onChange(next), !multiple && !remove);
    }
    function move(from, to) {
      const index = options.findIndex((o) => o.label === from);
      if (!onConfigure || index < 0 || to < 0 || to >= options.length || to === index) return;
      const next = options.slice();
      next.splice(to, 0, ...next.splice(index, 1));
      const grip = root.current?.querySelector(".kms-choice__grip:focus");
      void run(() => onConfigure(next)).then(() => grip?.focus());
    }
    function color(option, tone) {
      if (onConfigure)
        void run(
          () => onConfigure(options.map((o) => o.label === option.label ? { ...o, tone } : o))
        );
    }
    return /* @__PURE__ */ h(
      "div",
      {
        ref: root,
        className: "kms-choice",
        "aria-busy": busy,
        onKeyDown: (event) => {
          if (event.key === "Escape" && !event.nativeEvent.isComposing) {
            event.preventDefault();
            event.stopPropagation();
            if (menu) {
              setMenu(void 0);
              input.current?.focus();
            } else if (!busy) onDismiss?.();
          }
        }
      },
      /* @__PURE__ */ h(
        "div",
        {
          className: "kms-choice__input",
          onClick: (event) => {
            if (event.target === event.currentTarget) input.current?.focus();
          }
        },
        value.map((name) => /* @__PURE__ */ h(Select, { key: name, tone: options.find((o) => o.label === name)?.tone }, /* @__PURE__ */ h("span", null, name), /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            disabled: busy,
            "aria-label": "\u0423\u0431\u0440\u0430\u0442\u044C \xAB" + name + "\xBB",
            onClick: () => choose(name, true)
          },
          /* @__PURE__ */ h(Icon, { name: "close", size: 14 })
        ))),
        /* @__PURE__ */ h(
          "input",
          {
            ref: input,
            "aria-label": label,
            autoFocus,
            value: query,
            maxLength: 80,
            placeholder: value.length ? "" : canCreate ? placeholder : "\u041D\u0430\u0439\u0442\u0438 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u2026",
            autoComplete: "off",
            readOnly: busy,
            "aria-controls": id,
            "aria-describedby": id + "-hint",
            onChange: (event) => filter(event.target.value),
            onKeyDown: (event) => {
              if (event.nativeEvent.isComposing || busy) return;
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                if (count) setCursor((active + (event.key === "ArrowDown" ? 1 : -1) + count) % count);
              } else if (event.key === "Enter") {
                event.preventDefault();
                if (create && active === 0) choose(typed);
                else {
                  const option = visible[active - Number(create)];
                  if (option) choose(option.label);
                }
              } else if (event.key === "Backspace" && !query && value.length) {
                event.preventDefault();
                choose(value[value.length - 1], true);
              }
            }
          }
        )
      ),
      /* @__PURE__ */ h("div", { className: "kms-choice__hint", id: id + "-hint" }, invalid || (canCreate ? "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442" : "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442")),
      /* @__PURE__ */ h("span", { className: "kms-choice__announcement", "aria-live": "polite", "aria-atomic": "true" }, create && active === 0 ? "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \xAB" + typed + "\xBB" : visible[active - Number(create)]?.label),
      /* @__PURE__ */ h("div", { className: "kms-choice__list", role: "group", "aria-label": "\u0412\u0430\u0440\u0438\u0430\u043D\u0442\u044B", id }, create && /* @__PURE__ */ h(
        "button",
        {
          className: "kms-choice__new",
          type: "button",
          disabled: busy,
          "data-active": active === 0,
          onMouseMove: () => setCursor(0),
          onClick: () => choose(typed)
        },
        "\u0421\u043E\u0437\u0434\u0430\u0442\u044C ",
        /* @__PURE__ */ h(Select, null, typed)
      ), visible.map((option, i) => {
        const name = option.label;
        const selected = value.includes(name);
        const expanded = menu === name;
        return /* @__PURE__ */ h("div", { key: name, className: "kms-choice__item" }, /* @__PURE__ */ h(
          "div",
          {
            className: cx("kms-choice__row", target === name && "kms-choice__row--target"),
            "data-active": active === i + Number(create),
            onMouseMove: () => setCursor(i + Number(create)),
            onDragOver: (e) => {
              if (drag) {
                e.preventDefault();
                setTarget(name);
              }
            },
            onDrop: (e) => {
              if (drag) {
                e.preventDefault();
                move(drag, i);
                setDrag(void 0);
                setTarget(void 0);
              }
            }
          },
          configurable && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: "kms-choice__grip",
              draggable: !busy,
              title: "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435 \u0438\u043B\u0438 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439\u0442\u0435 \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u0432\u0432\u0435\u0440\u0445 \u0438 \u0432\u043D\u0438\u0437",
              "aria-label": "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \xAB" + name + "\xBB",
              onClick: () => setMenu(expanded ? void 0 : name),
              onKeyDown: (e) => {
                if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                  e.preventDefault();
                  move(name, i + (e.key === "ArrowUp" ? -1 : 1));
                }
              },
              onDragStart: (e) => {
                e.dataTransfer.setData("text/plain", name);
                e.dataTransfer.effectAllowed = "move";
                setDrag(name);
                setMenu(void 0);
              },
              onDragEnd: () => {
                setDrag(void 0);
                setTarget(void 0);
              }
            },
            /* @__PURE__ */ h(Icon, { name: "grip", size: 16 })
          ),
          /* @__PURE__ */ h(
            "button",
            {
              className: "kms-choice__option",
              disabled: busy,
              type: "button",
              "aria-pressed": selected,
              onClick: () => choose(name)
            },
            /* @__PURE__ */ h(Select, { tone: option.tone }, name),
            selected && /* @__PURE__ */ h(Icon, { name: "check", size: 15 })
          ),
          configurable && /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              className: "kms-choice__more",
              "aria-label": "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C \xAB" + name + "\xBB",
              "aria-expanded": expanded,
              onClick: () => setMenu(expanded ? void 0 : name)
            },
            /* @__PURE__ */ h(Icon, { name: "dots", size: 17 })
          )
        ), expanded && /* @__PURE__ */ h(
          "div",
          {
            className: "kms-choice__settings",
            role: "group",
            "aria-label": "\u0426\u0432\u0435\u0442 \u0438 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \xB7 " + name
          },
          /* @__PURE__ */ h("div", { className: "kms-choice__colors" }, palette.map(([tone, title]) => /* @__PURE__ */ h(
            "button",
            {
              key: tone,
              type: "button",
              title,
              "aria-label": title,
              "aria-pressed": tone === (option.tone ?? "neutral"),
              onClick: () => color(option, tone)
            },
            /* @__PURE__ */ h(Select, { tone }, tone === (option.tone ?? "neutral") && /* @__PURE__ */ h(Icon, { name: "check", size: 14 }))
          ))),
          /* @__PURE__ */ h("button", { type: "button", disabled: !i, onClick: () => move(name, i - 1) }, "\u0412\u044B\u0448\u0435"),
          /* @__PURE__ */ h(
            "button",
            {
              type: "button",
              disabled: i === visible.length - 1,
              onClick: () => move(name, i + 1)
            },
            "\u041D\u0438\u0436\u0435"
          )
        ));
      }), !count && !invalid && /* @__PURE__ */ h("div", { className: "kms-choice__hint" }, typed ? "\u041D\u0435\u0442 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432" : "\u041F\u043E\u043A\u0430 \u043D\u0435\u0442 \u0432\u0430\u0440\u0438\u0430\u043D\u0442\u043E\u0432")),
      error && /* @__PURE__ */ h("div", { role: "alert" }, error)
    );
  }

  // packages/ui/src/Avatar/index.tsx
  function Avatar(props) {
    var size = props.size || 22;
    return /* @__PURE__ */ h(
      "span",
      {
        className: cx("kms-avatar", "kms-avatar--" + (props.tone || "navy")),
        "aria-hidden": "true",
        style: { width: size, height: size, fontSize: Math.round(size * 0.46) }
      },
      props.initial
    );
  }

  // packages/ui/src/Person/index.tsx
  function Person(props) {
    return /* @__PURE__ */ h("span", { className: "kms-person" }, /* @__PURE__ */ h(Avatar, { initial: props.initial || (props.name || "?").charAt(0), size: props.size || 22 }), props.name);
  }

  // packages/ui/src/WorkspaceHeading/index.tsx
  function WorkspaceHeading(props) {
    var name = props.workspace || "\u041F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E";
    var open = !!(props.expanded && props.children);
    var heading = /* @__PURE__ */ h(
      "h1",
      {
        className: "kms-heading",
        ref: props.headingRef,
        tabIndex: props.headingRef ? -1 : void 0
      },
      props.prefix || "\u041F\u043E\u0438\u0441\u043A \u0432 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435",
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          ref: props.buttonRef,
          onClick: props.onToggle,
          className: "kms-switcher",
          "aria-haspopup": "menu",
          "aria-expanded": props.expanded ? "true" : "false"
        },
        props.displayName ?? "\xAB" + name + "\xBB",
        /* @__PURE__ */ h("span", { className: "kms-vh" }, props.changeLabel ?? " (\u0441\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E)"),
        /* @__PURE__ */ h(Icon, { name: open ? "chevronUp" : "chevronDown", size: 22, strokeWidth: 1.8 })
      )
    );
    if (!open) return heading;
    return /* @__PURE__ */ h("div", { className: "kms-headingwrap" }, heading, /* @__PURE__ */ h("div", { className: "kms-headingwrap__menu" }, props.children));
  }

  // packages/ui/src/WorkspaceMenu/index.tsx
  function WorkspaceMenu(props) {
    var items = props.items || [];
    var focused = props.focused;
    return /* @__PURE__ */ h("div", { className: "kms-menu kms-wsmenu", style: props.style }, /* @__PURE__ */ h("div", { role: "menu", "aria-label": props.label || "\u041F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430" }, /* @__PURE__ */ h("div", { role: "group", "aria-label": "\u0412\u0430\u0448\u0438 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430" }, /* @__PURE__ */ h("p", { className: "kms-wsmenu__label", "aria-hidden": "true" }, "\u0412\u0430\u0448\u0438 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430"), items.map(function(w, i) {
      return /* @__PURE__ */ h(
        "a",
        {
          key: w.name,
          href: w.href || "#",
          onClick: props.onSelect ? (event) => {
            event.preventDefault();
            props.onSelect?.(i);
          } : void 0,
          role: "menuitemradio",
          "aria-checked": w.current ? "true" : "false",
          className: "kms-menuitem kms-wsmenu__item",
          "data-focused": i === focused ? "true" : void 0,
          tabIndex: i === focused ? 0 : -1
        },
        /* @__PURE__ */ h("span", { className: "kms-wslist__tile", "aria-hidden": "true" }, (w.name || "?").charAt(0)),
        /* @__PURE__ */ h("span", { className: "kms-wsmenu__text" }, /* @__PURE__ */ h("span", { className: "kms-menuitem__title" }, w.name), w.meta ? /* @__PURE__ */ h("span", { className: "kms-menuitem__hint" }, w.meta) : null),
        w.current ? /* @__PURE__ */ h(Icon, { name: "check", size: 18, strokeWidth: 2, color: "var(--navy)" }) : /* @__PURE__ */ h("span", null)
      );
    })), /* @__PURE__ */ h("div", { role: "separator", className: "kms-menu__sep" }), /* @__PURE__ */ h(
      "a",
      {
        href: props.createHref || "#",
        onClick: props.onCreate ? (event) => {
          event.preventDefault();
          props.onCreate?.();
        } : void 0,
        role: "menuitem",
        className: "kms-menuitem kms-wsmenu__create",
        "data-focused": focused === items.length ? "true" : void 0,
        tabIndex: focused === items.length ? 0 : -1
      },
      /* @__PURE__ */ h(Icon, { name: "plus", size: 20, color: "var(--navy)", strokeWidth: 1.6 }),
      /* @__PURE__ */ h("span", { className: "kms-menuitem__title" }, props.createLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E")
    )));
  }

  // packages/ui/src/SearchField/index.tsx
  var React4 = __toESM(require_react(), 1);
  function SearchField(props) {
    var id = React4.useId ? React4.useId() : "kms-q";
    var phone = props.layout === "phone";
    return /* @__PURE__ */ h(
      "form",
      {
        role: "search",
        className: cx("kms-search", phone && "kms-search--phone"),
        onSubmit: function(e) {
          e.preventDefault();
          if (props.onSubmit)
            props.onSubmit(String(new FormData(e.currentTarget).get("query") ?? ""));
        }
      },
      /* @__PURE__ */ h("label", { htmlFor: id, className: "kms-vh" }, props.label || "\u041F\u043E\u0438\u0441\u043A"),
      /* @__PURE__ */ h("div", { className: "kms-search__field" }, /* @__PURE__ */ h(Icon, { name: "search", size: 20, strokeWidth: 1.7, className: "kms-search__icon" }), /* @__PURE__ */ h(
        "input",
        {
          id,
          type: "search",
          className: "kms-search__input",
          placeholder: props.placeholder || (phone ? "\u041F\u043E\u0438\u0441\u043A \u0432 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435" : "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B, \u0437\u0430\u043F\u0438\u0441\u0438 \u0431\u0430\u0437, \u0444\u0430\u0439\u043B\u044B \u0438 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B PDF"),
          name: "query",
          ref: props.ref,
          defaultValue: props.value === void 0 ? props.defaultValue : void 0,
          value: props.value,
          onChange: props.onChange
        }
      ), props.shortcut === false || phone ? null : /* @__PURE__ */ h("kbd", { className: "kms-kbd" }, props.shortcut || "Ctrl K")),
      /* @__PURE__ */ h(Button, { type: "submit", size: phone ? void 0 : "lg" }, props.submitLabel || "\u041D\u0430\u0439\u0442\u0438")
    );
  }

  // packages/ui/src/Sidebar/index.tsx
  var React5 = __toESM(require_react(), 1);
  function Sidebar(props) {
    var st = React5.useState(!!props.collapsed);
    var collapsed = st[0], setCollapsed = st[1];
    React5.useEffect(
      function() {
        setCollapsed(!!props.collapsed);
      },
      [props.collapsed]
    );
    var id = React5.useId ? React5.useId() : "kms-sb";
    function toggle() {
      setCollapsed(!collapsed);
      if (props.onToggle) props.onToggle(!collapsed);
    }
    var toggleBtn = /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "kms-sidebar__iconbtn",
        onClick: toggle,
        "aria-expanded": !collapsed,
        "aria-controls": id,
        "aria-label": collapsed ? "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0431\u043E\u043A\u043E\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C" : "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0431\u043E\u043A\u043E\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C",
        title: collapsed ? "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C" : "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C"
      },
      /* @__PURE__ */ h(Icon, { name: collapsed ? "sidebarExpand" : "sidebarCollapse" })
    );
    var create = /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "kms-sidebar__iconbtn kms-sidebar__create",
        onClick: props.onCreate,
        "aria-label": props.createLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
        title: props.createLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C"
      },
      /* @__PURE__ */ h(Icon, { name: "plus" })
    );
    return /* @__PURE__ */ h(
      "nav",
      {
        className: cx("kms-sidebar", collapsed && "kms-sidebar--collapsed", props.className),
        "aria-label": props.label || "\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0443",
        style: props.style
      },
      /* @__PURE__ */ h("div", { className: "kms-sidebar__brand" }, /* @__PURE__ */ h("span", { className: "kms-sidebar__product" }, props.product || "KMS"), /* @__PURE__ */ h("span", { className: "kms-sidebar__tools" }, create, toggleBtn)),
      /* @__PURE__ */ h("div", { id, className: "kms-sidebar__scroll" }, props.children),
      props.footer ? /* @__PURE__ */ h("div", { className: "kms-sidebar__footer kms-sidebar__footer--fixed" }, props.footer) : null
    );
  }

  // packages/ui/src/SidebarFooter/index.tsx
  function SidebarFooter(props) {
    return /* @__PURE__ */ h("div", { className: "kms-sidebar__footer" }, props.children);
  }

  // packages/ui/src/NavGroup/index.tsx
  function NavGroup(props) {
    return /* @__PURE__ */ h("div", { className: "kms-navgroup" }, /* @__PURE__ */ h("span", { className: "kms-navgroup__label" }, props.label), props.children);
  }

  // packages/ui/src/NavItem/index.tsx
  function NavItem(props) {
    var account = props.variant === "account";
    var inner = /* @__PURE__ */ h(Fragment2, null, account ? /* @__PURE__ */ h(
      Avatar,
      {
        initial: props.initial || (props.label || "?").charAt(0),
        size: 28,
        tone: "amber"
      }
    ) : /* @__PURE__ */ h(Icon, { name: props.icon || "page", style: { opacity: 0.9 } }), /* @__PURE__ */ h("span", { className: "kms-navitem__label" }, props.label), props.count !== void 0 ? /* @__PURE__ */ h("span", { className: "kms-navitem__count" }, props.count) : null, account ? /* @__PURE__ */ h(Icon, { name: "chevronUpDown", size: 16, strokeWidth: 1.8, color: "var(--on-navy-muted)" }) : null);
    var style = void 0;
    var cls = cx(
      "kms-navitem",
      account && "kms-navitem--account",
      props.indent && "kms-navitem--indent"
    );
    if (props.as === "button" || account) {
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          className: cls,
          style,
          title: props.label,
          "aria-current": props.current ? "page" : void 0,
          "aria-label": props.ariaLabel,
          "aria-haspopup": account ? "menu" : void 0,
          "aria-expanded": account ? !!props.expanded : void 0,
          onClick: props.onClick
        },
        inner
      );
    }
    return /* @__PURE__ */ h(
      "a",
      {
        className: cls,
        href: props.href || "#",
        style,
        title: props.label,
        "aria-current": props.current ? "page" : void 0
      },
      inner
    );
  }

  // packages/ui/src/AccountMenu/index.tsx
  var React6 = __toESM(require_react(), 1);
  function AccountMenu(props) {
    var focused = props.focused === void 0 ? 0 : props.focused;
    var menu = React6.useRef(null);
    var interactive = !!(props.onAccount || props.onKms || props.onSignOut);
    React6.useEffect(
      function() {
        if (props.autoFocus) menu.current?.querySelector('[role="menuitem"]')?.focus();
      },
      [props.autoFocus]
    );
    var items = [
      {
        title: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442",
        hint: "\u041F\u0440\u043E\u0444\u0438\u043B\u044C, \u0432\u0445\u043E\u0434 \u0447\u0435\u0440\u0435\u0437 Google, \u043A\u043B\u044E\u0447 API",
        icon: "user",
        action: props.onAccount
      },
      {
        title: "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 KMS",
        hint: "\u042F\u0437\u044B\u043A, \u0442\u0435\u043C\u0430, \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F \u043D\u0430 \u044D\u0442\u043E\u043C \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435",
        icon: "settings",
        action: props.onKms
      }
    ];
    function keyboard(event) {
      if (!interactive) return;
      var entries = Array.from(
        event.currentTarget.querySelectorAll('[role="menuitem"]')
      );
      var index = entries.indexOf(document.activeElement);
      var next = -1;
      if (event.key === "ArrowDown") next = (index + 1) % entries.length;
      else if (event.key === "ArrowUp") next = (index - 1 + entries.length) % entries.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = entries.length - 1;
      else if (event.key === "Escape" && props.onClose) {
        event.stopPropagation();
        props.onClose();
        return;
      } else return;
      event.preventDefault();
      entries[next]?.focus();
    }
    return /* @__PURE__ */ h("div", { className: cx("kms-menu", props.docked && "kms-menu--docked"), style: props.style }, /* @__PURE__ */ h("div", { className: "kms-menu__head" }, /* @__PURE__ */ h(Avatar, { initial: (props.name || "?").charAt(0), size: 36, tone: "amber" }), /* @__PURE__ */ h("span", { style: { display: "flex", flexDirection: "column", minWidth: 0 } }, /* @__PURE__ */ h("span", { style: { fontWeight: 600, fontSize: 15 } }, props.name), props.email ? /* @__PURE__ */ h(
      "span",
      {
        style: {
          fontSize: 13,
          color: "var(--ink-muted)",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        }
      },
      props.email
    ) : null)), /* @__PURE__ */ h(
      "div",
      {
        ref: menu,
        role: "menu",
        "aria-label": "\u0410\u043A\u043A\u0430\u0443\u043D\u0442 \u0438 KMS",
        style: { display: "flex", flexDirection: "column", gap: 2 },
        onKeyDown: keyboard
      },
      items.map(function(it, i) {
        return /* @__PURE__ */ h(
          "button",
          {
            key: it.title,
            type: "button",
            role: "menuitem",
            className: "kms-menuitem",
            "data-focused": i === focused && !interactive ? "true" : void 0,
            tabIndex: i === focused ? 0 : -1,
            onClick: it.action
          },
          /* @__PURE__ */ h(Icon, { name: it.icon, size: 20, color: "var(--navy)", strokeWidth: 1.5 }),
          /* @__PURE__ */ h("span", null, /* @__PURE__ */ h("span", { className: "kms-menuitem__title" }, it.title), /* @__PURE__ */ h("span", { className: "kms-menuitem__hint" }, it.hint))
        );
      }),
      /* @__PURE__ */ h("div", { role: "separator", className: "kms-menu__sep" }),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          role: "menuitem",
          className: "kms-menuitem",
          tabIndex: -1,
          style: { alignItems: "center" },
          onClick: props.onSignOut
        },
        /* @__PURE__ */ h(Icon, { name: "logout", size: 20, color: "var(--navy)", strokeWidth: 1.5 }),
        /* @__PURE__ */ h("span", null, props.signOutLabel || "\u0412\u044B\u0439\u0442\u0438")
      )
    ));
  }

  // packages/ui/src/HomeIntro/index.tsx
  function HomeIntro(props) {
    return /* @__PURE__ */ h("div", { className: "kms-homeintro" }, /* @__PURE__ */ h("p", null, props.children || "\u0412\u0430\u0448\u0430 \u0433\u043B\u0430\u0432\u043D\u0430\u044F: \u0435\u0451 \u0432\u0438\u0434\u0438\u0442\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u044B."), /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        icon: "layout",
        className: "kms-btn--customize",
        onClick: props.onCustomize
      },
      props.customizeLabel || "\u041D\u0430\u0441\u0442\u0440\u043E\u0438\u0442\u044C"
    ));
  }

  // packages/ui/src/Widget/index.tsx
  var React8 = __toESM(require_react(), 1);

  // packages/ui/src/WidgetActionsMenu/index.tsx
  var React7 = __toESM(require_react(), 1);
  function WidgetActionsMenu(props) {
    const menu = React7.useRef(null);
    React7.useEffect(() => {
      if (props.onWidth) menu.current?.querySelector("[aria-checked=true]")?.focus();
    }, []);
    var full = props.width === "full";
    function item(label, extra, lead) {
      return h(
        "button",
        Object.assign({ type: "button", className: "kms-menuitem", tabIndex: -1 }, extra),
        lead || /* @__PURE__ */ h("span", null),
        label
      );
    }
    var check = function(on) {
      return on ? /* @__PURE__ */ h(Icon, { name: "check", size: 16, strokeWidth: 2, color: "var(--navy)" }) : /* @__PURE__ */ h("span", null);
    };
    return /* @__PURE__ */ h(
      "div",
      {
        ref: menu,
        onKeyDown: props.onWidth ? (event) => {
          if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
          event.preventDefault();
          const items = Array.from(
            event.currentTarget.querySelectorAll("button:not(:disabled)")
          );
          const i = items.indexOf(document.activeElement);
          items[event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : (i + (event.key === "ArrowDown" ? 1 : -1) + items.length) % items.length]?.focus();
        } : void 0,
        id: props.id,
        role: "menu",
        "aria-label": props.label,
        className: "kms-menu kms-menu--compact",
        style: props.style
      },
      /* @__PURE__ */ h("div", { role: "group", "aria-label": "\u0428\u0438\u0440\u0438\u043D\u0430" }, item(
        "\u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0448\u0438\u0440\u0438\u043D\u044B",
        {
          role: "menuitemradio",
          "aria-checked": String(!full),
          onClick: () => props.onWidth?.("half"),
          "data-focused": !full && props.focusChecked ? "true" : void 0
        },
        check(!full)
      ), item(
        "\u0412\u043E \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443",
        {
          role: "menuitemradio",
          "aria-checked": String(full),
          onClick: () => props.onWidth?.("full"),
          "data-focused": full && props.focusChecked ? "true" : void 0
        },
        check(full)
      )),
      /* @__PURE__ */ h("div", { role: "separator", className: "kms-menu__sep" }),
      item(
        "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u044B\u0448\u0435",
        { role: "menuitem", disabled: props.first, onClick: () => props.onMove?.(-1) },
        /* @__PURE__ */ h(Icon, { name: "arrowUp", size: 16, color: "var(--navy)", strokeWidth: 1.7 })
      ),
      item(
        "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0438\u0436\u0435",
        { role: "menuitem", disabled: props.last, onClick: () => props.onMove?.(1) },
        /* @__PURE__ */ h(Icon, { name: "arrowDown", size: 16, color: "var(--navy)", strokeWidth: 1.7 })
      ),
      /* @__PURE__ */ h("div", { role: "separator", className: "kms-menu__sep" }),
      item(
        "\u041F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u044B \u0432\u0438\u0434\u0436\u0435\u0442\u0430\u2026",
        // The prototype has no widget settings yet, so the entry stays visible but unavailable.
        { role: "menuitem", disabled: !!props.onWidth },
        /* @__PURE__ */ h(Icon, { name: "settings", size: 16, color: "var(--navy)" })
      )
    );
  }

  // packages/ui/src/Widget/index.tsx
  function renderSubtitle(sub) {
    if (!Array.isArray(sub)) return sub;
    return sub.map(function(p, i) {
      var part = typeof p === "string" ? p : p.href ? /* @__PURE__ */ h("a", { href: p.href }, p.text) : p.text;
      return /* @__PURE__ */ h(Fragment2, { key: i }, i ? " \xB7 " : null, part);
    });
  }
  function Widget(props) {
    const [opened, setOpen] = React8.useState(false);
    const [moving, grab] = React8.useState(false);
    const trigger = React8.useRef(null);
    function close() {
      setOpen(false);
      trigger.current?.focus();
    }
    var autoId = React8.useId ? React8.useId() : "kms-w";
    var headingId = props.id || autoId;
    var menuId = headingId + "-menu";
    var width = props.width || "half";
    var name = props.title || props.kind;
    var head = props.hideHeader ? null : /* @__PURE__ */ h("div", { className: "kms-widget__head" }, /* @__PURE__ */ h("div", { className: "kms-widget__titles" }, /* @__PURE__ */ h("h3", { id: headingId, className: "kms-widget__title" }, props.title || props.kind), props.subtitle ? /* @__PURE__ */ h("span", { className: "kms-widget__sub" }, renderSubtitle(props.subtitle)) : null), props.action ? /* @__PURE__ */ h("span", { className: "kms-widget__action" }, props.action) : props.actionLabel ? /* @__PURE__ */ h("a", { className: "kms-widget__action", href: props.actionHref || "#" }, props.actionLabel) : null);
    var body = h(
      "div",
      Object.assign(
        {
          className: cx("kms-widget__body", props.toolsInHeader && "kms-widget__body--tools"),
          style: props.bodyStyle
        },
        props.editing ? { inert: true } : null
      ),
      head,
      props.children
    );
    var cls = cx(
      "kms-widget",
      "kms-widget--" + width,
      props.appearance === "inline" && "kms-widget--inline",
      props.editing && "kms-widget--editing",
      props.className
    );
    if (!props.editing) {
      return /* @__PURE__ */ h(
        "section",
        {
          className: cls,
          "aria-labelledby": props.hideHeader ? void 0 : headingId,
          style: props.style
        },
        body
      );
    }
    var phone = props.layout === "phone";
    var toolbar = /* @__PURE__ */ h(
      "div",
      {
        role: "toolbar",
        draggable: !!props.onDropWidget,
        onDragStart: (e) => e.dataTransfer.setData("application/x-kms-widget", props.kind),
        onKeyDown: props.onMove ? (event) => {
          const buttons = Array.from(event.currentTarget.querySelectorAll("button"));
          const i = buttons.indexOf(event.target);
          const key = event.key;
          if (i === 0 && moving && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key)) {
            event.preventDefault();
            props.onMove?.(key === "ArrowLeft" || key === "ArrowUp" ? -1 : 1);
            return;
          }
          if (key === "Escape") {
            grab(false);
            return;
          }
          if (!["ArrowLeft", "ArrowRight"].includes(key)) return;
          event.preventDefault();
          buttons[(i + (key === "ArrowLeft" ? -1 : 1) + buttons.length) % buttons.length].focus();
        } : void 0,
        "aria-label": "\u0412\u0438\u0434\u0436\u0435\u0442 \xAB" + name + "\xBB",
        className: cx("kms-toolbar", phone && "kms-toolbar--phone")
      },
      /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "grip",
          onClick: props.onMove ? () => grab(!moving) : void 0,
          pressed: props.onMove ? moving : void 0,
          iconOnly: true,
          tabIndex: 0,
          ariaLabel: phone ? "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u044C \u0432\u0438\u0434\u0436\u0435\u0442 \xAB" + name + "\xBB. \u0423\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439\u0442\u0435 \u0438 \u0432\u0435\u0434\u0438\u0442\u0435" : "\u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u044C \u0432\u0438\u0434\u0436\u0435\u0442 \xAB" + name + "\xBB. \u041F\u0440\u043E\u0431\u0435\u043B \u2014 \u0432\u0437\u044F\u0442\u044C, \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u2014 \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C",
          style: { cursor: "grab" }
        }
      ),
      props.onMove ? /* @__PURE__ */ h("span", { className: "kms-vh", "aria-live": "polite" }, moving ? "\u0412\u0438\u0434\u0436\u0435\u0442 \xAB" + name + "\xBB \u0432\u0437\u044F\u0442. \u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E\u0442, Escape \u043E\u0442\u043F\u0443\u0441\u043A\u0430\u0435\u0442" : "") : null,
      /* @__PURE__ */ h("span", { className: "kms-toolbar__label" }, /* @__PURE__ */ h("span", { className: "kms-toolbar__kind" }, props.kind), phone ? null : " \xB7 ", phone ? null : width === "full" ? "\u0432\u043E \u0432\u0441\u044E \u0448\u0438\u0440\u0438\u043D\u0443" : "\u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u0448\u0438\u0440\u0438\u043D\u044B"),
      /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "dots",
          ref: trigger,
          onClick: props.onWidth ? () => setOpen(!opened) : void 0,
          iconOnly: true,
          tabIndex: -1,
          hasPopup: phone ? "dialog" : "menu",
          expanded: !!props.menuOpen || opened,
          controls: props.menuOpen || opened ? menuId : void 0,
          ariaLabel: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0432\u0438\u0434\u0436\u0435\u0442\u043E\u043C \xAB" + name + "\xBB"
        }
      ),
      /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          tone: "danger",
          onClick: props.onRemove,
          icon: "close",
          iconOnly: true,
          tabIndex: -1,
          ariaLabel: "\u0423\u0431\u0440\u0430\u0442\u044C \u0432\u0438\u0434\u0436\u0435\u0442 \xAB" + name + "\xBB"
        }
      )
    );
    return /* @__PURE__ */ h(
      "li",
      {
        className: cls,
        style: props.style,
        onDragOver: props.onDropWidget ? (e) => e.preventDefault() : void 0,
        onDrop: props.onDropWidget ? (e) => {
          e.preventDefault();
          props.onDropWidget?.(e.dataTransfer.getData("application/x-kms-widget"));
        } : void 0,
        onBlur: (e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            setOpen(false);
            grab(false);
          }
        },
        onKeyDown: (e) => {
          if (opened && e.key === "Escape") {
            e.preventDefault();
            close();
          }
        }
      },
      toolbar,
      (props.menuOpen || opened) && !phone ? /* @__PURE__ */ h("div", { className: "kms-toolbar__menu" }, /* @__PURE__ */ h(
        WidgetActionsMenu,
        {
          id: menuId,
          label: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0432\u0438\u0434\u0436\u0435\u0442\u043E\u043C \xAB" + name + "\xBB",
          width,
          focusChecked: !props.onWidth,
          onWidth: props.onWidth ? (w) => {
            close();
            props.onWidth?.(w);
          } : void 0,
          onMove: (d) => {
            close();
            props.onMove?.(d);
          },
          first: props.first,
          last: props.last
        }
      )) : null,
      body
    );
  }

  // packages/ui/src/CallNumberList/index.tsx
  function CallNumberList(props) {
    return /* @__PURE__ */ h("ul", { className: "kms-callnums" }, (props.items || []).map(function(it, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("a", { href: it.href || "#", className: "kms-callnum-row" }, /* @__PURE__ */ h("span", { className: "kms-callnum" }, it.callNumber), /* @__PURE__ */ h("span", { className: "kms-callnum-row__text" }, /* @__PURE__ */ h("span", { className: "kms-callnum-row__title" }, it.title), /* @__PURE__ */ h("span", { className: "kms-callnum-row__meta" }, [it.kind, it.meta].filter(Boolean).join(" \xB7 ")))));
    }));
  }

  // packages/ui/src/Field/index.tsx
  var React9 = __toESM(require_react(), 1);

  // packages/ui/src/Breadcrumbs/index.tsx
  function renderParts(parts) {
    if (parts === void 0 || parts === null) return null;
    if (!Array.isArray(parts)) return parts;
    return parts.map(function(p, i) {
      if (typeof p === "string") return /* @__PURE__ */ h(Fragment2, { key: i }, p);
      if ("strong" in p && p.strong) return /* @__PURE__ */ h("strong", { key: i }, p.strong);
      if ("em" in p && p.em) return /* @__PURE__ */ h("em", { key: i }, p.em);
      if ("page" in p && p.page && p.missing)
        return /* @__PURE__ */ h(
          "a",
          {
            key: i,
            href: p.href || "#",
            className: "kms-pagelink kms-pagelink--missing",
            "aria-label": p.page + " \u2014 " + (p.missingNote || "\u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0430") + ", \u0441\u043E\u0437\u0434\u0430\u0442\u044C"
          },
          /* @__PURE__ */ h(Icon, { name: p.icon || "page", size: 15, strokeWidth: 1.6 }),
          p.page,
          /* @__PURE__ */ h("span", { className: "kms-pagelink__note", "aria-hidden": "true" }, " (" + (p.missingNote || "\u0435\u0449\u0451 \u043D\u0435 \u0441\u043E\u0437\u0434\u0430\u043D\u0430") + ")")
        );
      if ("page" in p && p.page)
        return /* @__PURE__ */ h("a", { key: i, href: p.href || "#", className: "kms-pagelink" }, /* @__PURE__ */ h(Icon, { name: p.icon || "page", size: 15, strokeWidth: 1.6 }), p.page);
      if ("deleted" in p && p.deleted)
        return /* @__PURE__ */ h("span", { key: i, className: "kms-pagelink kms-pagelink--deleted", title: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430" }, /* @__PURE__ */ h(Icon, { name: "page", size: 15, strokeWidth: 1.6 }), /* @__PURE__ */ h("s", null, p.deleted), /* @__PURE__ */ h("span", { className: "kms-pagelink__note" }, " (\u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0443\u0434\u0430\u043B\u0435\u043D\u0430)"));
      if ("link" in p && p.link)
        return /* @__PURE__ */ h("a", { key: i, href: p.href || "#" }, p.link);
      if ("lang" in p && p.lang)
        return /* @__PURE__ */ h("span", { key: i, lang: p.lang }, p.text);
      return /* @__PURE__ */ h(Fragment2, { key: i }, "text" in p ? p.text : null);
    });
  }
  function audienceLabel(a) {
    if (!a) return "";
    var names = a.names || [];
    var more = a.more || 0;
    var text = "\u0422\u043E\u043B\u044C\u043A\u043E " + names.join(", ");
    if (more) text += " \u0438 \u0435\u0449\u0451 " + more;
    return text;
  }
  function Breadcrumbs(props) {
    var items = props.items || [];
    return /* @__PURE__ */ h("nav", { className: "kms-crumbs", "aria-label": props.label || "\u041F\u0443\u0442\u044C \u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435" }, /* @__PURE__ */ h("ol", null, items.map(function(it, i) {
      var last = i === items.length - 1;
      return /* @__PURE__ */ h("li", { key: i }, i ? /* @__PURE__ */ h(
        Icon,
        {
          name: "chevronRight",
          size: 14,
          strokeWidth: 1.8,
          className: "kms-crumbs__sep"
        }
      ) : null, last ? /* @__PURE__ */ h("span", { "aria-current": "page" }, it.text) : /* @__PURE__ */ h("a", { href: it.href || "#" }, it.text));
    })));
  }

  // packages/ui/src/Field/index.tsx
  function optionOf(o) {
    return typeof o === "string" ? { value: o, label: o } : o;
  }
  function Field(props) {
    var id = React9.useId ? React9.useId() : "kms-f";
    var kind = props.kind || "text";
    var err = !!props.error;
    var msg = props.error || props.hint;
    const ref = React9.useCallback(
      (node) => {
        if (typeof props.ref === "function") return props.ref(node);
        if (props.ref) props.ref.current = node;
      },
      [props.ref]
    );
    var common = {
      id,
      className: cx(
        "kms-field__control",
        "kms-field__control--" + kind,
        err && "kms-field__control--error",
        props.readOnly && "kms-field__control--readonly"
      ),
      value: props.controlled ? props.value ?? "" : void 0,
      defaultValue: props.controlled ? void 0 : props.value,
      ref,
      onChange: props.onChange,
      disabled: props.disabled,
      autoFocus: props.autoFocus,
      readOnly: props.readOnly,
      "aria-invalid": err ? "true" : void 0,
      "aria-describedby": msg ? id + "-m" : void 0,
      style: props.width ? { width: props.width } : void 0
    };
    if (kind === "file") {
      var desc = [id + "-s", msg ? id + "-m" : null].filter(Boolean).join(" ");
      return /* @__PURE__ */ h("div", { className: "kms-field" }, /* @__PURE__ */ h("span", { className: "kms-field__label", id: id + "-l" }, props.label), /* @__PURE__ */ h("span", { className: "kms-field__row" }, /* @__PURE__ */ h(
        "input",
        {
          type: "file",
          ref,
          id,
          className: "kms-vh",
          accept: props.accept,
          multiple: props.multiple,
          onChange: props.onChange,
          "aria-labelledby": id + "-l " + id + "-b",
          "aria-describedby": desc,
          "aria-invalid": err ? "true" : void 0
        }
      ), /* @__PURE__ */ h(
        "label",
        {
          htmlFor: id,
          id: id + "-b",
          className: "kms-btn kms-btn--secondary kms-field__file"
        },
        /* @__PURE__ */ h(Icon, { name: "upload", size: 16 }),
        props.buttonLabel || (props.multiple ? "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B\u044B" : "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0444\u0430\u0439\u043B")
      ), /* @__PURE__ */ h("span", { id: id + "-s", className: cx("kms-field__suffix", err && "kms-field__msg--error") }, props.value || (props.multiple ? "\u0424\u0430\u0439\u043B\u044B \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D\u044B" : "\u0424\u0430\u0439\u043B \u043D\u0435 \u0432\u044B\u0431\u0440\u0430\u043D"))), msg ? /* @__PURE__ */ h(
        "p",
        {
          id: id + "-m",
          className: cx("kms-field__msg", err && "kms-field__msg--error"),
          role: err ? "alert" : void 0
        },
        err ? /* @__PURE__ */ h(Icon, { name: "warning", size: 15, strokeWidth: 1.8 }) : null,
        renderParts(msg)
      ) : null);
    }
    var control = kind === "select" ? h(
      "select",
      common,
      (props.options || []).map(function(o) {
        o = optionOf(o);
        return /* @__PURE__ */ h("option", { key: o.value, value: o.value }, o.label);
      })
    ) : kind === "textarea" ? h("textarea", Object.assign({ rows: props.rows || 3 }, common)) : h(
      "input",
      Object.assign(
        {
          type: kind === "number" || kind === "password" || kind === "email" || kind === "search" ? kind : "text",
          autoComplete: props.autoComplete,
          inputMode: kind === "number" ? "numeric" : void 0,
          min: props.min,
          max: props.max,
          placeholder: props.placeholder
        },
        common
      )
    );
    return /* @__PURE__ */ h("div", { className: cx("kms-field", props.inline && "kms-field--inline") }, /* @__PURE__ */ h("label", { htmlFor: id, className: cx("kms-field__label", props.hideLabel && "kms-vh") }, props.label), props.inline ? /* @__PURE__ */ h("span", { className: "kms-field__row" }, control, props.suffix ? /* @__PURE__ */ h("span", { className: "kms-field__suffix" }, props.suffix) : null) : control, msg ? /* @__PURE__ */ h(
      "p",
      {
        id: id + "-m",
        className: cx("kms-field__msg", err && "kms-field__msg--error"),
        role: err ? "alert" : void 0
      },
      err ? /* @__PURE__ */ h(Icon, { name: "warning", size: 15, strokeWidth: 1.8 }) : null,
      renderParts(msg)
    ) : null);
  }

  // packages/ui/src/PinnedLinks/index.tsx
  function DataList(props) {
    var cols = props.columns || [];
    var rows = props.rows || [];
    var db = props.database;
    var list = /* @__PURE__ */ h("ul", { className: "kms-dtlist", "aria-label": db ? db.label : props.label }, rows.map(function(r, i) {
      var first = r[0];
      var title = first && typeof first === "object" && first.kind === "title" ? first : {
        kind: "title",
        text: typeof first === "string" ? first : first && first.text || "\u0417\u0430\u043F\u0438\u0441\u044C"
      };
      var open = db && db.openRow === i;
      var selecting = db && db.selectedRows && !db.readOnly;
      var selected = !!(selecting && db?.selectedRows?.includes(i));
      return /* @__PURE__ */ h(
        "li",
        {
          key: i,
          className: cx("kms-dtcard", selecting && "kms-dtcard--selecting"),
          "data-open": open ? "" : void 0,
          "data-selected": selected ? "" : void 0
        },
        /* @__PURE__ */ h("h4", { className: "kms-dtcard__title" }, selecting ? /* @__PURE__ */ h("label", { className: "kms-dtcard__check" }, /* @__PURE__ */ h(
          "input",
          {
            type: "checkbox",
            defaultChecked: selected,
            "aria-label": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \xAB" + title.text + "\xBB"
          }
        )) : null, renderCell(title)),
        /* @__PURE__ */ h("dl", { className: "kms-dtcard__props" }, r.slice(1).map(function(c, j) {
          var col = cols[j + 1] || {};
          return /* @__PURE__ */ h(Fragment2, { key: j }, /* @__PURE__ */ h("dt", null, col.icon ? /* @__PURE__ */ h(Icon, { name: col.icon, size: 14 }) : null, col.label), /* @__PURE__ */ h("dd", null, renderCell(c)));
        }))
      );
    }));
    var calcs = db && db.calculations ? db.calculations.map(function(c, i) {
      return c && i > 0 ? /* @__PURE__ */ h("span", { key: i }, (c.label.indexOf(" ") > 0 ? c.label : (cols[i] || {}).label + ": " + c.label.toLowerCase()) + " ", /* @__PURE__ */ h("b", null, String(c.value))) : null;
    }) : null;
    var foot = props.footer === false || !rows.length ? null : /* @__PURE__ */ h("div", { className: "kms-dtlist__foot" }, db && db.readOnly ? /* @__PURE__ */ h("span", null) : /* @__PURE__ */ h(
      Button,
      {
        variant: "text",
        icon: "plus",
        href: db && db.newHref,
        className: "kms-dtlist__new"
      },
      props.newLabel || "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C"
    ), /* @__PURE__ */ h("span", { className: "kms-table__count" }, "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E ", /* @__PURE__ */ h("b", null, String(props.count !== void 0 ? props.count : rows.length)), calcs ? /* @__PURE__ */ h("span", { className: "kms-dtlist__calcs" }, calcs) : null));
    var body = /* @__PURE__ */ h("div", { className: "kms-dtlistwrap" }, list, foot);
    if (!db) return body;
    return /* @__PURE__ */ h("div", { className: "kms-db kms-db--phone" }, databaseControls(db, true), body, /* @__PURE__ */ h(DatabaseSelection, { db }), props.children);
  }
  function PinnedLinks(props) {
    return /* @__PURE__ */ h(Fragment2, null, /* @__PURE__ */ h("ul", { className: cx("kms-pins", props.layout === "phone" && "kms-pins--phone") }, (props.items || []).map(function(it, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("a", { href: it.href || "#", className: "kms-pin" }, /* @__PURE__ */ h(Icon, { name: it.icon || "page", color: "var(--navy)", strokeWidth: 1.5 }), /* @__PURE__ */ h("span", { className: "kms-pin__text" }, /* @__PURE__ */ h("span", { className: "kms-pin__title" }, it.title), it.kind ? /* @__PURE__ */ h("span", { className: "kms-pin__kind" }, it.kind) : null)));
    })), props.hiddenCount ? /* @__PURE__ */ h("p", { className: "kms-note" }, /* @__PURE__ */ h(Icon, { name: "lock", color: "var(--ink-muted)" }), props.hiddenCount === 1 ? "\u041E\u0434\u043D\u0430 \u0441\u0441\u044B\u043B\u043A\u0430 \u0441\u043A\u0440\u044B\u0442\u0430: \u0443 \u0432\u0430\u0441 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430." : "\u0421\u043A\u0440\u044B\u0442\u043E \u0441\u0441\u044B\u043B\u043E\u043A: " + props.hiddenCount + ". \u0423 \u0432\u0430\u0441 \u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430.") : null);
  }

  // packages/ui/src/DataTable/index.tsx
  function renderCell(c) {
    if (c == null || typeof c === "object" && c.kind === "empty")
      return /* @__PURE__ */ h("span", { className: "kms-table__muted" }, "\u2014");
    if (typeof c === "string") return c;
    switch (c.kind) {
      case "title":
        return /* @__PURE__ */ h("a", { href: c.href || "#", onClick: c.onOpen, className: "kms-table__title", title: c.text }, /* @__PURE__ */ h(Icon, { name: c.icon || "user", size: 16, color: "var(--navy)", strokeWidth: 1.5 }), /* @__PURE__ */ h("span", { className: "kms-table__title-text" }, c.text));
      case "relation":
        return /* @__PURE__ */ h(RelationChip, { href: c.href }, c.text);
      case "select":
        if (c.choices) return /* @__PURE__ */ h("span", { className: "kms-choice-values" }, c.choices.map((o) => /* @__PURE__ */ h(Select, { key: o.label, tone: o.tone }, o.label)));
        return /* @__PURE__ */ h(Select, { tone: c.tone }, c.text);
      case "person":
        return /* @__PURE__ */ h(Person, { name: c.text, initial: c.initial, size: c.size });
      case "rollup":
        return /* @__PURE__ */ h("span", { className: "kms-db__rollup" }, c.text);
      case "date":
        return /* @__PURE__ */ h("time", { className: "kms-db__date", dateTime: c.dateTime }, c.text);
      case "muted":
        return /* @__PURE__ */ h("span", { className: "kms-table__muted" }, c.text);
      default:
        return c.text;
    }
  }
  function tableSelection(label, checked, onChange, mixed) {
    return /* @__PURE__ */ h("label", { className: "kms-db__check" }, /* @__PURE__ */ h(
      "input",
      {
        type: "checkbox",
        ref: mixed === void 0 ? void 0 : (input) => {
          if (input) input.indeterminate = mixed;
        },
        "aria-label": label,
        checked: onChange ? !!checked : void 0,
        defaultChecked: onChange ? void 0 : checked,
        onChange
      }
    ));
  }
  function databaseControls(db, phone = false) {
    return /* @__PURE__ */ h(Fragment2, null, /* @__PURE__ */ h("div", { className: "kms-db__bar" }, /* @__PURE__ */ h("nav", { className: "kms-db__tabs", "aria-label": "\u041F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u0431\u0430\u0437\u044B" }, (db.tabs || []).map(function(tab) {
      return /* @__PURE__ */ h(
        "a",
        {
          key: tab.label,
          href: tab.href || "#",
          onClick: tab.onClick ? (event) => {
            event.preventDefault();
            tab.onClick?.();
          } : void 0,
          "aria-current": tab.active ? "page" : void 0
        },
        tab.label
      );
    })), /* @__PURE__ */ h("div", { className: "kms-db__tools" }, typeof db.search === "string" ? /* @__PURE__ */ h(
      Field,
      {
        label: "\u041F\u043E\u0438\u0441\u043A \u0432 \u0431\u0430\u0437\u0435",
        kind: "search",
        hideLabel: true,
        placeholder: "\u041F\u043E\u0438\u0441\u043A \u0432 \u0431\u0430\u0437\u0435",
        value: db.search,
        controlled: !!db.onSearch,
        autoFocus: !!db.onSearch,
        onChange: db.onSearch ? (event) => db.onSearch?.(event.target.value) : void 0
      }
    ) : null, (db.tools || []).map(function(tool) {
      return /* @__PURE__ */ h(
        Button,
        {
          key: tool.label,
          size: "sm",
          variant: tool.active ? "secondary" : "ghost",
          iconOnly: !!phone,
          hasPopup: phone && tool.popup ? "dialog" : void 0,
          icon: tool.icon,
          className: "kms-db__tool",
          href: tool.href,
          ariaLabel: tool.label,
          onClick: tool.onClick
        },
        tool.label
      );
    }), !db.readOnly && db.newLabel ? /* @__PURE__ */ h(
      SplitButton,
      {
        href: db.newHref,
        menuHref: db.menuHref,
        expanded: db.menuOpen,
        onClick: db.onNew,
        onMenu: db.onTemplates
      },
      db.newLabel
    ) : null)), db.filters && db.filters.length ? /* @__PURE__ */ h("div", { className: "kms-db__filters", "aria-label": "\u0410\u043A\u0442\u0438\u0432\u043D\u044B\u0435 \u0444\u0438\u043B\u044C\u0442\u0440\u044B" }, db.filters.map(function(filter) {
      return /* @__PURE__ */ h(Chip, { key: filter.label, active: true, icon: "filter", onClick: filter.onClick }, filter.label);
    }), db.clearHref || db.onClearFilters ? /* @__PURE__ */ h(Button, { size: "sm", variant: "text", href: db.clearHref, onClick: db.onClearFilters }, "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440\u044B") : null) : null);
  }
  function DatabaseSelection({ db }) {
    const count = db.selectedRows?.length ?? 0;
    if (!count || db.readOnly || !db.selection) return null;
    return /* @__PURE__ */ h("div", { className: "kms-db__selection-bar", role: "group", "aria-label": "\u0412\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438" }, /* @__PURE__ */ h("span", { role: "status" }, "\u0412\u044B\u0431\u0440\u0430\u043D\u043E \u0437\u0430\u043F\u0438\u0441\u0435\u0439: ", count), /* @__PURE__ */ h("div", { className: "kms-actions" }, db.selection.actions.map((action) => /* @__PURE__ */ h(
      Button,
      {
        key: action.label,
        size: "sm",
        variant: "secondary",
        href: action.href,
        onClick: action.onClick
      },
      action.label
    )), /* @__PURE__ */ h(
      Button,
      {
        size: "sm",
        variant: "text",
        href: db.selection.clearHref,
        onClick: db.selection.onClear
      },
      "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0432\u044B\u0431\u043E\u0440"
    )));
  }
  function tableColumnKind(column, rows, index) {
    if (index === 0) return "title";
    var typed = rows.map(function(row) {
      return row[index];
    }).find(function(cell) {
      return !!cell && typeof cell === "object" && cell.kind !== "empty";
    });
    return typed ? typed.kind : column.icon === "calendar" ? "date" : column.icon === "relation" ? "relation" : "text";
  }
  function DataTable(props) {
    if (props.layout === "phone") return DataList(props);
    var cols = props.columns || [];
    var rows = props.rows || [];
    var db = props.database;
    var selectable = db && db.selectable && !db.readOnly;
    var extend = db && db.addProperty && !db.readOnly;
    const calculations = db?.calculations;
    var kinds = cols.map(function(column, index) {
      return tableColumnKind(column, rows, index);
    });
    var tableLabel = db && db.label || "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0437\u0430\u043F\u0438\u0441\u0435\u0439";
    var table = /* @__PURE__ */ h(
      "div",
      {
        className: cx(
          "kms-tablewrap kms-record-table-wrap",
          selectable && "kms-tablewrap--selectable"
        ),
        style: props.flush === false ? { margin: 0 } : void 0,
        tabIndex: 0,
        role: "region",
        "aria-label": tableLabel
      },
      /* @__PURE__ */ h(
        "table",
        {
          className: cx("kms-table kms-record-table", props.wrap && "kms-record-table--wrap"),
          style: props.minWidth ? { minWidth: props.minWidth } : void 0,
          "aria-label": tableLabel
        },
        /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, db && selectable ? /* @__PURE__ */ h("th", { className: "kms-db__selection", scope: "col" }, tableSelection(
          "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0432\u0441\u0435 \u0432\u0438\u0434\u0438\u043C\u044B\u0435 \u0437\u0430\u043F\u0438\u0441\u0438",
          db.selectedRows && rows.length > 0 && db.selectedRows.length === rows.length,
          db.onSelectAll,
          !!(db.selectedRows?.length && db.selectedRows.length < rows.length)
        )) : null, cols.map(function(c, i) {
          return /* @__PURE__ */ h(
            "th",
            {
              key: i,
              scope: "col",
              style: c.width ? { minWidth: c.width, width: c.width } : void 0,
              className: cx(
                "kms-record-table__col--" + kinds[i],
                i === 0 && "kms-db__titlecell"
              )
            },
            c.href || c.onOpen ? /* @__PURE__ */ h(
              Button,
              {
                variant: "ghost",
                size: "sm",
                icon: c.icon,
                href: c.href,
                onClick: c.onOpen,
                ariaLabel: "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E: " + c.label
              },
              /* @__PURE__ */ h("span", { className: "kms-record-table__column-label" }, c.label)
            ) : /* @__PURE__ */ h("span", null, c.icon ? /* @__PURE__ */ h(Icon, { name: c.icon, size: 14 }) : null, c.label),
            c.onResize && /* @__PURE__ */ h(
              "button",
              {
                type: "button",
                className: "kms-db__column-resize",
                "aria-label": "\u0428\u0438\u0440\u0438\u043D\u0430 \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430: " + c.label,
                onPointerDown: (event) => {
                  event.currentTarget.setPointerCapture(event.pointerId);
                  event.currentTarget.dataset.start = String(event.clientX);
                  event.currentTarget.dataset.width = String(
                    event.currentTarget.parentElement?.getBoundingClientRect().width ?? 140
                  );
                },
                onPointerMove: (event) => {
                  if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
                  c.onResize?.(
                    Number(event.currentTarget.dataset.width) + event.clientX - Number(event.currentTarget.dataset.start)
                  );
                },
                onKeyDown: (event) => {
                  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                  event.preventDefault();
                  c.onResize?.(
                    (event.currentTarget.parentElement?.getBoundingClientRect().width ?? 140) + (event.key === "ArrowRight" ? 16 : -16)
                  );
                }
              }
            )
          );
        }), db && extend ? /* @__PURE__ */ h("th", { scope: "col" }, /* @__PURE__ */ h(
          Button,
          {
            variant: "ghost",
            size: "sm",
            icon: "plus",
            iconOnly: true,
            ariaLabel: "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u043E",
            onClick: db.onAddProperty
          }
        )) : null)),
        /* @__PURE__ */ h("tbody", null, rows.map(function(r, i) {
          var first = r[0];
          var title = typeof first === "string" ? first : first?.text || "\u0417\u0430\u043F\u0438\u0441\u044C";
          var selected = !!(selectable && (db?.selectedRows || []).indexOf(i) >= 0);
          var open = db && db.openRow === i;
          return /* @__PURE__ */ h(Fragment2, { key: i }, props.groupLabels?.[i] !== void 0 && /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h(
            "th",
            {
              className: "kms-db__group",
              scope: "row",
              colSpan: cols.length + Number(!!selectable) + Number(!!extend)
            },
            props.groupLabels[i]
          )), /* @__PURE__ */ h("tr", { "data-selected": selected ? "" : void 0, "data-open": open ? "" : void 0 }, db && selectable ? /* @__PURE__ */ h("td", { className: "kms-db__selection" }, tableSelection(
            "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \xAB" + title + "\xBB",
            selected,
            db.onSelectRow ? function(e) {
              db?.onSelectRow?.(i, e.target.checked);
            } : void 0
          )) : null, r.map(function(c, j) {
            var cell = renderCell(c);
            if (typeof c === "string" && c.length > 18) {
              cell = /* @__PURE__ */ h("span", { className: "kms-record-table__text", title: c, tabIndex: 0 }, c);
            }
            if (db && j === 0 && first && typeof first === "object" && first.kind === "title") {
              cell = /* @__PURE__ */ h("div", { className: "kms-db__title" }, cell, /* @__PURE__ */ h("span", { className: "kms-db__open", id: first.openId }, /* @__PURE__ */ h(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  icon: "externalLink",
                  iconOnly: true,
                  className: "kms-db__open-button",
                  href: first.href ?? void 0,
                  onClick: first.onOpen,
                  ariaLabel: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \xAB" + title + "\xBB"
                },
                "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"
              )));
            }
            return /* @__PURE__ */ h(
              "td",
              {
                key: j,
                className: cx(
                  "kms-record-table__col--" + kinds[j],
                  j === 0 && "kms-db__titlecell"
                )
              },
              props.renderCell ? props.renderCell(i, j, cell) : cell
            );
          }), extend ? /* @__PURE__ */ h("td", null) : null));
        })),
        props.footer === false ? null : /* @__PURE__ */ h("tfoot", null, !db ? /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("td", null, /* @__PURE__ */ h("button", { type: "button", className: "kms-table__new" }, /* @__PURE__ */ h(Icon, { name: "plus", size: 15, strokeWidth: 1.8 }), props.newLabel || "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C")), /* @__PURE__ */ h("td", { colSpan: Math.max(1, cols.length - 1), className: "kms-table__count" }, "\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E ", /* @__PURE__ */ h("b", null, String(props.count !== void 0 ? props.count : rows.length)))) : /* @__PURE__ */ h(Fragment2, null, !db.readOnly ? /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("td", { colSpan: cols.length + Number(!!selectable) + Number(!!extend) }, /* @__PURE__ */ h(
          Button,
          {
            size: "sm",
            variant: "text",
            icon: "plus",
            href: db.newHref,
            onClick: db.onNew
          },
          props.newLabel || "\u041D\u043E\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C"
        ))) : null, calculations ? /* @__PURE__ */ h("tr", null, selectable ? /* @__PURE__ */ h("td", null) : null, cols.map(function(col, i) {
          var result = calculations[i];
          return /* @__PURE__ */ h(
            "td",
            {
              key: i,
              className: "kms-db__calc",
              tabIndex: db?.onSearch && result ? 0 : void 0
            },
            result ? /* @__PURE__ */ h(Fragment2, null, result.label, " ", /* @__PURE__ */ h("b", null, result.value)) : null
          );
        }), extend ? /* @__PURE__ */ h("td", null) : null) : null))
      )
    );
    if (!db) return table;
    return /* @__PURE__ */ h("div", { className: "kms-db" }, databaseControls(db), /* @__PURE__ */ h(DatabaseSelection, { db }), table, props.children);
  }

  // packages/ui/src/RecordCard/index.tsx
  function RecordCard(props) {
    return /* @__PURE__ */ h("div", { className: "kms-record" }, /* @__PURE__ */ h("span", { className: "kms-callnum kms-record__callnum" }, props.callNumber), /* @__PURE__ */ h("div", { className: "kms-record__main" }, /* @__PURE__ */ h("a", { href: props.href || "#", className: "kms-record__title" }, props.title), /* @__PURE__ */ h("dl", { className: "kms-props" }, (props.properties || []).map(function(p, i) {
      var v = p.value;
      var small = function(c) {
        return c && typeof c === "object" && c.kind === "person" && !c.size ? Object.assign({ size: 20 }, c) : c;
      };
      var rendered = Array.isArray(v) ? v.map(function(c, j) {
        return /* @__PURE__ */ h(Fragment2, { key: j }, renderCell(small(c)));
      }) : v && typeof v === "object" && "kind" in v && v.kind ? renderCell(small(v)) : v;
      return /* @__PURE__ */ h(Fragment2, { key: i }, /* @__PURE__ */ h("dt", null, p.label), /* @__PURE__ */ h("dd", null, rendered));
    }))));
  }

  // packages/ui/src/PagePreview/index.tsx
  function PagePreview(props) {
    return /* @__PURE__ */ h("article", { className: "kms-preview" }, props.heading ? /* @__PURE__ */ h("h4", null, props.heading) : null, props.children, props.more ? /* @__PURE__ */ h("p", { className: "kms-preview__more" }, props.more) : null);
  }

  // packages/ui/src/EditBar/index.tsx
  function EditBar(props) {
    if (props.layout === "phone") {
      return /* @__PURE__ */ h("div", { className: "kms-editbar kms-editbar--phone" }, /* @__PURE__ */ h("div", { className: "kms-editbar__text" }, /* @__PURE__ */ h("h2", { id: props.id, className: "kms-editbar__title" }, props.title || "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0433\u043B\u0430\u0432\u043D\u043E\u0439"), /* @__PURE__ */ h("p", { className: "kms-editbar__desc" }, props.description || "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443 \u0438 \u0432\u0438\u0434\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u043C.")), /* @__PURE__ */ h(
        Button,
        {
          variant: "secondary",
          icon: "dots",
          iconOnly: true,
          hasPopup: "dialog",
          expanded: !!props.moreOpen,
          ariaLabel: "\u0413\u043B\u0430\u0432\u043D\u0430\u044F \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E: \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u0438\u043B\u0438 \u0432\u0435\u0440\u043D\u0443\u0442\u044C",
          className: "kms-editbar__more"
        }
      ), /* @__PURE__ */ h(Button, { style: { padding: "0 20px", fontWeight: 600, minHeight: 44 } }, props.doneLabel || "\u0413\u043E\u0442\u043E\u0432\u043E"));
    }
    return /* @__PURE__ */ h("div", { className: "kms-editbar" }, /* @__PURE__ */ h(Icon, { name: "layout", color: "var(--navy)" }), /* @__PURE__ */ h("div", { className: "kms-editbar__text" }, /* @__PURE__ */ h("h2", { id: props.id, className: "kms-editbar__title" }, props.title || "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430 \u0433\u043B\u0430\u0432\u043D\u043E\u0439"), /* @__PURE__ */ h("p", { className: "kms-editbar__desc" }, props.description || "\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F \u0441\u0440\u0430\u0437\u0443 \u0438 \u0432\u0438\u0434\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u043C.")), props.canSetDefault === false ? null : /* @__PURE__ */ h(Button, { variant: "secondary" }, "\u0423\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u044C \u043A\u0430\u043A \u0433\u043B\u0430\u0432\u043D\u0443\u044E \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E"), /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        hasPopup: "dialog",
        expanded: props.resetOpen ? true : void 0
      },
      "\u0412\u0435\u0440\u043D\u0443\u0442\u044C \u0433\u043B\u0430\u0432\u043D\u0443\u044E \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E"
    ), /* @__PURE__ */ h(Button, { style: { padding: "0 20px", fontWeight: 600 } }, props.doneLabel || "\u0413\u043E\u0442\u043E\u0432\u043E"));
  }

  // packages/ui/src/StatusLine/index.tsx
  function StatusLine(props) {
    return /* @__PURE__ */ h("div", { role: "status", className: "kms-status" }, /* @__PURE__ */ h("span", null, props.children), props.undoLabel ? /* @__PURE__ */ h(Button, { variant: "text", icon: "undo", onClick: props.onUndo }, props.undoLabel) : null);
  }

  // packages/ui/src/Toast/index.tsx
  var React10 = __toESM(require_react(), 1);
  function Toast(props) {
    var warning = props.tone === "warning";
    var [hovered, setHovered] = React10.useState(false);
    var [focused, setFocused] = React10.useState(false);
    var close = React10.useRef(props.onClose);
    close.current = props.onClose;
    var held = hovered || focused;
    React10.useEffect(
      function() {
        if (!props.duration || held) return;
        var timer = setTimeout(function() {
          close.current?.();
        }, props.duration);
        return function() {
          clearTimeout(timer);
        };
      },
      [props.duration, held]
    );
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-toast", warning && "kms-toast--warning"),
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        onFocus: () => setFocused(true),
        onBlur: (event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }
      },
      /* @__PURE__ */ h(
        Icon,
        {
          name: warning ? "warning" : "check",
          size: 18,
          strokeWidth: 1.8,
          className: "kms-toast__icon"
        }
      ),
      /* @__PURE__ */ h("p", { className: "kms-toast__text", role: props.live === false ? void 0 : "status" }, props.children),
      props.actionLabel ? /* @__PURE__ */ h(Button, { variant: "text", href: props.actionHref, onClick: props.onAction }, props.actionLabel) : null,
      /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
          onClick: props.onClose
        }
      )
    );
  }

  // packages/ui/src/PresetPicker/index.tsx
  var React11 = __toESM(require_react(), 1);
  var SEARCH_FROM = 8;
  function PresetPicker(props) {
    const id = React11.useId();
    const root = React11.useRef(null);
    const trigger = React11.useRef(null);
    const popup = React11.useRef(null);
    const sheet = props.layout === "sheet";
    const elsewhere = !!props.openHref || !!props.onOpen;
    const [open, setOpen] = React11.useState(!!props.open || sheet);
    const [query, setQuery] = React11.useState("");
    const [own, setOwn] = React11.useState(props.value);
    const value = props.onChange ? props.value : own;
    const selected = props.options.find((option) => option.value === value);
    const typed = query.trim().toLocaleLowerCase();
    const matches = props.options.filter(
      (option) => option.group && (option.title + " " + (option.description || "")).toLocaleLowerCase().includes(typed)
    );
    const groups = [...new Set(matches.map((option) => option.group))];
    const visible = [
      ...props.options.filter((option) => !option.group),
      ...groups.flatMap((group) => matches.filter((option) => option.group === group))
    ];
    const [active, setActive] = React11.useState(props.value);
    const index = Math.max(
      0,
      visible.findIndex((option) => option.value === active)
    );
    const searchable = props.options.length >= SEARCH_FROM;
    const optionId = (option) => option ? id + "-o-" + option.value : void 0;
    function show() {
      setQuery("");
      setActive(value);
      setOpen(true);
      requestAnimationFrame(
        () => popup.current?.querySelector('input, [role="listbox"]')?.focus()
      );
    }
    function hide() {
      if (sheet) return;
      setOpen(false);
      trigger.current?.focus();
    }
    function choose(option) {
      if (!option) return;
      setOwn(option.value);
      props.onChange?.(option.value);
      hide();
    }
    function search(text) {
      setQuery(text);
      const q = text.trim().toLocaleLowerCase();
      const first = props.options.find(
        (option) => option.group && (option.title + " " + (option.description || "")).toLocaleLowerCase().includes(q)
      );
      setActive(first?.value);
    }
    React11.useEffect(() => {
      const option = popup.current?.querySelector('[data-active="true"]');
      const box = option?.closest(sheet ? ".kms-sheet__body" : ".kms-preset__list");
      if (!open || !option || !box) return;
      const row2 = option.getBoundingClientRect();
      const view = box.getBoundingClientRect();
      if (row2.top < view.top) box.scrollTop -= view.top - row2.top;
      else if (row2.bottom > view.bottom) box.scrollTop += row2.bottom - view.bottom;
    }, [open, active, sheet]);
    React11.useEffect(() => {
      if (!open || sheet) return;
      const outside = (event) => {
        if (!root.current?.contains(event.target)) setOpen(false);
      };
      document.addEventListener("mousedown", outside);
      return () => document.removeEventListener("mousedown", outside);
    }, [open, sheet]);
    const keys = (event) => {
      if (event.nativeEvent.isComposing) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActive(visible[(index + step + visible.length) % visible.length]?.value);
      } else if (event.key === "Enter" || event.key === " " && !searchable) {
        event.preventDefault();
        if (visible[index]?.href) document.getElementById(optionId(visible[index]))?.click();
        else choose(visible[index]);
      } else if (event.key === "Escape" && !sheet) {
        event.preventDefault();
        event.stopPropagation();
        hide();
      }
    };
    const row = (option) => h(
      option.href ? "a" : "div",
      {
        key: option.value,
        id: optionId(option),
        role: "option",
        href: option.href,
        tabIndex: option.href ? -1 : void 0,
        "aria-selected": option.value === value,
        "data-active": open && option === visible[index],
        className: "kms-preset__option",
        onMouseMove: () => setActive(option.value),
        onClick: () => choose(option)
      },
      /* @__PURE__ */ h("span", { className: "kms-preset__text" }, /* @__PURE__ */ h("span", { className: "kms-preset__title" }, option.title), option.description ? /* @__PURE__ */ h("span", { className: "kms-preset__desc" }, option.description) : null),
      option.value === value ? /* @__PURE__ */ h(Icon, { name: "check", size: 16, strokeWidth: 1.8 }) : null
    );
    const list = /* @__PURE__ */ h(React11.Fragment, null, searchable ? /* @__PURE__ */ h("div", { className: "kms-preset__search" }, /* @__PURE__ */ h(Icon, { name: "search", size: 16 }), /* @__PURE__ */ h(
      "input",
      {
        role: "combobox",
        "aria-label": "\u041D\u0430\u0439\u0442\u0438 \u043F\u0440\u0435\u0441\u0435\u0442",
        "aria-expanded": true,
        "aria-controls": id + "-list",
        "aria-autocomplete": "list",
        "aria-activedescendant": optionId(visible[index]),
        autoComplete: "off",
        placeholder: "\u041D\u0430\u0439\u0442\u0438 \u043F\u0440\u0435\u0441\u0435\u0442\u2026",
        value: query,
        onChange: (event) => search(event.target.value),
        onKeyDown: keys
      }
    )) : null, /* @__PURE__ */ h(
      "div",
      {
        id: id + "-list",
        role: "listbox",
        "aria-labelledby": sheet ? void 0 : id + "-l",
        "aria-label": sheet ? props.label : void 0,
        tabIndex: searchable ? -1 : 0,
        "aria-activedescendant": searchable ? void 0 : optionId(visible[index]),
        className: "kms-preset__list",
        onKeyDown: searchable ? void 0 : keys
      },
      visible.filter((option) => !option.group).map(row),
      groups.map((group, i) => /* @__PURE__ */ h("div", { key: group, role: "group", "aria-labelledby": id + "-g" + i }, /* @__PURE__ */ h("div", { id: id + "-g" + i, className: cx("kms-preset__group") }, matches.find((option) => option.group === group)?.module ? /* @__PURE__ */ h(Icon, { name: "puzzle", size: 14, strokeWidth: 1.7 }) : null, group), matches.filter((option) => option.group === group).map(row)))
    ), typed ? /* @__PURE__ */ h("p", { role: "status", className: matches.length ? "kms-vh" : "kms-preset__empty" }, matches.length ? "\u041D\u0430\u0439\u0434\u0435\u043D\u043E: " + matches.length : "\u0413\u043E\u0442\u043E\u0432\u044B\u0445 \u043F\u0440\u0435\u0441\u0435\u0442\u043E\u0432 \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D\u043E") : null);
    if (sheet)
      return /* @__PURE__ */ h("div", { ref: popup, className: "kms-preset kms-preset--sheet" }, list);
    return /* @__PURE__ */ h(
      "div",
      {
        ref: root,
        className: "kms-field kms-preset",
        onBlur: (event) => {
          if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) setOpen(false);
        }
      },
      /* @__PURE__ */ h("span", { id: id + "-l", className: "kms-field__label" }, props.label),
      h(
        props.openHref ? "a" : "button",
        {
          ref: trigger,
          type: props.openHref ? void 0 : "button",
          href: props.openHref,
          className: "kms-preset__trigger",
          "aria-haspopup": elsewhere ? "dialog" : "listbox",
          "aria-expanded": elsewhere ? void 0 : open,
          "aria-labelledby": id + "-l " + id + "-v" + (selected?.description ? " " + id + "-d" : ""),
          onClick: () => elsewhere ? props.onOpen?.() : open ? hide() : show(),
          onKeyDown: (event) => {
            if (!elsewhere && !open && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
              event.preventDefault();
              show();
            }
          }
        },
        /* @__PURE__ */ h("span", { className: "kms-preset__text" }, /* @__PURE__ */ h("span", { id: id + "-v", className: "kms-preset__title" }, selected?.title || "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043F\u0440\u0435\u0441\u0435\u0442"), " ", selected?.description ? /* @__PURE__ */ h("span", { id: id + "-d", className: "kms-preset__desc" }, selected.description) : null),
        /* @__PURE__ */ h(Icon, { name: "chevronDown", size: 16, strokeWidth: 1.8 })
      ),
      open ? /* @__PURE__ */ h("div", { ref: popup, className: "kms-preset__popup" }, list) : null
    );
  }

  // packages/ui/src/AddWidgetPanel/index.tsx
  var React12 = __toESM(require_react(), 1);
  var WIDGET_KINDS = [
    {
      name: "\u041F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0431\u0430\u0437\u044B",
      desc: "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0438\u0437 \u0431\u0430\u0437\u044B \u0441\u043E \u0441\u0432\u043E\u0438\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C, \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u043E\u0439 \u0438 \u0447\u0438\u0441\u043B\u043E\u043C \u0441\u0442\u0440\u043E\u043A.",
      icon: "database"
    },
    {
      name: "\u041F\u0435\u0440\u0432\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C",
      desc: "\u041E\u0434\u043D\u0430 \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u044F: \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u0438 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u044F. \u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, \u0431\u043B\u0438\u0436\u0430\u0439\u0448\u0430\u044F \u0441\u0435\u0441\u0441\u0438\u044F.",
      icon: "card"
    },
    {
      name: "\u041D\u0435\u0434\u0430\u0432\u043D\u0438\u0435 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u044B",
      desc: "\u0412\u0441\u0435 \u043D\u0435\u0434\u0430\u0432\u043D\u0438\u0435, \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u0448\u0438 \u0438\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0445 \u0442\u0438\u043F\u043E\u0432.",
      icon: "clock"
    },
    {
      name: "\u041F\u0440\u0435\u0434\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B",
      desc: "\u041D\u0430\u0447\u0430\u043B\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u043D\u0435\u0451.",
      icon: "page"
    },
    {
      name: "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0451\u043D\u043D\u044B\u0435 \u0441\u0441\u044B\u043B\u043A\u0438",
      desc: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B, \u0431\u0430\u0437\u044B, \u0434\u043E\u0441\u043A\u0438 \u0438 \u0444\u0430\u0439\u043B\u044B, \u043A \u043A\u043E\u0442\u043E\u0440\u044B\u043C \u043D\u0443\u0436\u0435\u043D \u0431\u044B\u0441\u0442\u0440\u044B\u0439 \u0434\u043E\u0441\u0442\u0443\u043F.",
      icon: "pin"
    }
  ];
  var widgetKinds = WIDGET_KINDS;
  function AddWidgetPanel(props) {
    var id = React12.useId ? React12.useId() : "kms-add";
    return /* @__PURE__ */ h("section", { className: "kms-addpanel", "aria-labelledby": id }, /* @__PURE__ */ h(
      "div",
      {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12
        }
      },
      /* @__PURE__ */ h("div", { className: "kms-widget__titles" }, /* @__PURE__ */ h("h3", { id, className: "kms-widget__title" }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0432\u0438\u0434\u0436\u0435\u0442"), /* @__PURE__ */ h("span", { className: "kms-widget__sub" }, "\u041D\u043E\u0432\u044B\u0439 \u0432\u0438\u0434\u0436\u0435\u0442 \u0432\u0441\u0442\u0430\u043D\u0435\u0442 \u0432 \u043A\u043E\u043D\u0435\u0446 \u0433\u043B\u0430\u0432\u043D\u043E\u0439. \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A \u0438 \u0432\u0438\u0434 \u0437\u0430\u0434\u0430\u044E\u0442\u0441\u044F \u0432 \u0435\u0433\u043E \u043F\u0430\u0440\u0430\u043C\u0435\u0442\u0440\u0430\u0445.")),
      /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0421\u043A\u0440\u044B\u0442\u044C \u0441\u043F\u0438\u0441\u043E\u043A \u0432\u0438\u0434\u0436\u0435\u0442\u043E\u0432"
        }
      )
    ), /* @__PURE__ */ h("ul", { className: "kms-addpanel__list" }, (props.items || WIDGET_KINDS).map(function(k) {
      return /* @__PURE__ */ h("li", { key: k.name }, /* @__PURE__ */ h("button", { type: "button", className: "kms-addpanel__item" }, /* @__PURE__ */ h(Icon, { name: k.icon, size: 20, color: "var(--navy)", strokeWidth: 1.5 }), /* @__PURE__ */ h("span", { style: { display: "flex", flexDirection: "column", gap: 2 } }, /* @__PURE__ */ h("span", { style: { fontSize: 15, fontWeight: 500 } }, k.name), /* @__PURE__ */ h("span", { style: { fontSize: 13, color: "var(--ink-muted)" } }, k.desc)), /* @__PURE__ */ h(Icon, { name: "plus", color: "var(--navy)", strokeWidth: 1.7 })));
    })));
  }

  // packages/ui/src/EmptyState/index.tsx
  function EmptyState(props) {
    var tone = props.tone === "error" ? "var(--danger)" : "var(--navy)";
    return /* @__PURE__ */ h("div", { className: "kms-state" }, props.before || null, /* @__PURE__ */ h("div", { className: "kms-state__row" }, /* @__PURE__ */ h(
      Icon,
      {
        name: props.icon || (props.tone === "error" ? "warning" : "clock"),
        size: 20,
        color: tone,
        style: { marginTop: 1 }
      }
    ), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("p", { className: "kms-state__title" }, props.title), props.description ? /* @__PURE__ */ h("p", { className: "kms-state__desc" }, props.description) : null)), props.children ? /* @__PURE__ */ h("div", { className: "kms-actions", style: { paddingTop: 8 } }, props.children) : null);
  }

  // packages/ui/src/Skeleton/index.tsx
  function Skeleton(props) {
    var lines = props.lines || 4;
    var widths = ["70%", "100%", "92%", "60%", "84%", "76%"];
    var bars = [/* @__PURE__ */ h("span", { key: "h" })];
    for (var i = 0; i < lines; i++)
      bars.push(/* @__PURE__ */ h("span", { key: i, style: { width: widths[i % widths.length] } }));
    return /* @__PURE__ */ h("div", { className: "kms-skeleton", "aria-busy": "true" }, /* @__PURE__ */ h("p", { className: "kms-vh" }, props.label || "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430"), /* @__PURE__ */ h("div", { "aria-hidden": "true", style: { display: "flex", flexDirection: "column", gap: 8 } }, bars));
  }

  // packages/ui/src/ConfirmDialog/index.tsx
  var React13 = __toESM(require_react(), 1);
  function ConfirmDialog(props) {
    var id = React13.useId ? React13.useId() : "kms-dlg";
    var cancel = React13.useRef(null);
    var open = props.open !== false;
    React13.useEffect(
      function() {
        if (open) cancel.current?.focus();
      },
      [open]
    );
    if (!open) return null;
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-scrim", props.placement === "top" && "kms-scrim--top"),
        style: props.contained ? { position: "absolute" } : void 0
      },
      /* @__PURE__ */ h(
        "div",
        {
          role: "dialog",
          onKeyDown: props.onCancel ? function(event) {
            if (event.key !== "Escape") return;
            event.stopPropagation();
            props.onCancel();
          } : void 0,
          "aria-modal": props.modal === false ? void 0 : "true",
          "aria-labelledby": id + "-t",
          "aria-describedby": id + "-d",
          className: "kms-dialog"
        },
        /* @__PURE__ */ h("h2", { id: id + "-t", className: "kms-dialog__title" }, props.title),
        /* @__PURE__ */ h("p", { id: id + "-d", className: "kms-dialog__desc" }, props.description),
        /* @__PURE__ */ h("div", { className: "kms-dialog__actions" }, /* @__PURE__ */ h(
          Button,
          {
            variant: "secondary",
            ref: props.onCancel ? cancel : void 0,
            onClick: props.onCancel,
            style: props.onCancel ? void 0 : { outline: "2px solid var(--focus)", outlineOffset: 2 }
          },
          props.cancelLabel || "\u041E\u0442\u043C\u0435\u043D\u0430"
        ), /* @__PURE__ */ h(Button, { variant: props.tone === "danger" ? "danger" : "primary", onClick: props.onConfirm }, props.confirmLabel || "\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044C"))
      )
    );
  }

  // packages/ui/src/SearchSummary/index.tsx
  function plural(n, one, few, many) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
    return many;
  }
  function SearchSummary(props) {
    var n = props.count || 0;
    var shown = props.shown !== void 0 && props.shown !== n ? "\u041F\u043E\u043A\u0430\u0437\u0430\u043D\u043E " + props.shown + " \u0438\u0437 " + n : n + " " + plural(n, "\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442", "\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u0430", "\u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432");
    var visible = props.shown !== void 0 ? props.shown : n;
    return /* @__PURE__ */ h("div", { className: cx("kms-summary", props.layout === "phone" && "kms-summary--phone") }, /* @__PURE__ */ h("h2", { className: "kms-summary__title" }, /* @__PURE__ */ h("span", { role: "status" }, shown, " \u043F\u043E \u0437\u0430\u043F\u0440\u043E\u0441\u0443 ", /* @__PURE__ */ h("q", null, props.query))), visible > 0 ? /* @__PURE__ */ h("button", { type: "button", className: "kms-chip", "aria-haspopup": "listbox" }, props.sortLabel || "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0430\u043C\u044B\u0435 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0435", /* @__PURE__ */ h(Icon, { name: "chevronDown", size: 15 })) : null);
  }

  // packages/ui/src/SearchFilters/index.tsx
  var React14 = __toESM(require_react(), 1);
  function SearchFilters(props) {
    var items = props.items || [];
    var anyActive = items.some(function(f) {
      return f.active && !f.all;
    });
    var strip = React14.useRef(null);
    React14.useEffect(
      function() {
        var el = strip.current;
        if (props.layout !== "phone" || !anyActive || !el) return;
        var on = el.querySelector(".kms-chip--active");
        if (on) el.scrollLeft = on.offsetLeft - el.offsetLeft - 16;
      },
      [props.layout, anyActive]
    );
    return /* @__PURE__ */ h(
      "div",
      {
        ref: strip,
        className: cx("kms-filters", props.layout === "phone" && "kms-filters--phone"),
        role: "group",
        "aria-label": props.label || "\u0424\u0438\u043B\u044C\u0442\u0440 \u043F\u043E \u0442\u0438\u043F\u0443"
      },
      items.map(function(f, i) {
        return /* @__PURE__ */ h(
          "button",
          {
            key: i,
            type: "button",
            className: cx("kms-chip", f.active && "kms-chip--active"),
            "aria-pressed": !!f.active,
            onClick: props.onSelect ? () => props.onSelect?.(i) : void 0,
            disabled: f.count === 0 && !f.active
          },
          f.icon ? /* @__PURE__ */ h(Icon, { name: f.icon, size: 15 }) : null,
          f.label,
          f.count !== void 0 ? /* @__PURE__ */ h("span", { className: "kms-chip__count" }, String(f.count)) : null
        );
      }),
      props.tags === false ? null : /* @__PURE__ */ h("button", { type: "button", className: "kms-chip", "aria-haspopup": "listbox" }, "\u041C\u0435\u0442\u043A\u0438", /* @__PURE__ */ h(Icon, { name: "chevronDown", size: 15 })),
      anyActive ? /* @__PURE__ */ h(Button, { variant: "text", icon: "close", onClick: props.onClear }, props.clearLabel || "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0444\u0438\u043B\u044C\u0442\u0440") : null
    );
  }

  // packages/ui/src/SearchResult/index.tsx
  var React15 = __toESM(require_react(), 1);
  function renderMarked(parts) {
    if (!Array.isArray(parts)) return parts;
    return parts.map(function(p, i) {
      if (typeof p === "string") return /* @__PURE__ */ h(Fragment2, { key: i }, p);
      if ("mark" in p && p.mark)
        return /* @__PURE__ */ h("mark", { key: i, className: "kms-mark" }, p.mark);
      return /* @__PURE__ */ h(Fragment2, { key: i }, "text" in p ? p.text : null);
    });
  }
  function renderInline(text) {
    var out = [], re = /(\*\*[^*]+\*\*|\*[^*]+\*)/g, last = 0, m, k = 0;
    while (m = re.exec(text)) {
      if (m.index > last) out.push(text.slice(last, m.index));
      var t = m[0];
      out.push(
        t.charAt(1) === "*" ? /* @__PURE__ */ h("strong", { key: k++ }, t.slice(2, -2)) : /* @__PURE__ */ h("em", { key: k++ }, t.slice(1, -1))
      );
      last = m.index + t.length;
    }
    if (last < text.length) out.push(text.slice(last));
    return out;
  }
  function renderMarkdown(md) {
    return String(md || "").split(/\n\s*\n/).map(function(block, i) {
      var lines = block.split("\n");
      if (lines.every(function(l) {
        return /^\s*- /.test(l);
      })) {
        return /* @__PURE__ */ h("ul", { key: i }, lines.map(function(l, j) {
          return /* @__PURE__ */ h("li", { key: j }, renderInline(l.replace(/^\s*- /, "")));
        }));
      }
      return /* @__PURE__ */ h("p", { key: i }, renderInline(block.replace(/\n/g, " ")));
    });
  }
  var MATCH_NOTES = {
    semantic: "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u043F\u043E \u0441\u043C\u044B\u0441\u043B\u0443",
    crossLanguage: "\u041D\u0430\u0439\u0434\u0435\u043D\u043E \u0432 \u0442\u0435\u043A\u0441\u0442\u0435 \u043D\u0430 \u0434\u0440\u0443\u0433\u043E\u043C \u044F\u0437\u044B\u043A\u0435"
  };
  function SearchResult(props) {
    var id = React15.useId ? React15.useId() : "kms-r";
    var external = !!props.service;
    var exp = React15.useState(!!props.expanded);
    var expanded = props.onExpandedChange ? !!props.expanded : exp[0], setExpanded = exp[1];
    var badge = external ? /* @__PURE__ */ h("span", { className: "kms-badge kms-badge--service" }, /* @__PURE__ */ h(Icon, { name: "externalLink", size: 13, strokeWidth: 1.8 }), (props.labels?.service || "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A") + " ", props.service) : /* @__PURE__ */ h("span", { className: "kms-badge" }, /* @__PURE__ */ h(Icon, { name: props.icon || "page", size: 13, strokeWidth: 1.8 }), props.type);
    var matchNote = props.match && props.match !== "exact" ? /* @__PURE__ */ h("p", { className: "kms-result__match" }, /* @__PURE__ */ h(
      Icon,
      {
        name: props.match === "crossLanguage" ? "translate" : "search",
        size: 14,
        strokeWidth: 1.7
      }
    ), props.matchNote || MATCH_NOTES[props.match]) : null;
    var replaces = props.replaces ? /* @__PURE__ */ h("p", { className: "kms-result__replaces" }, /* @__PURE__ */ h("span", { className: "kms-select kms-select--info" }, props.labels?.replaces || "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442"), /* @__PURE__ */ h("span", null, props.replaces.text), /* @__PURE__ */ h("a", { href: props.replaces.href || "#" }, props.replaces.openLabel || "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B")) : null;
    var replacedBy = props.replacedBy ? /* @__PURE__ */ h("p", { className: "kms-result__replaced" }, /* @__PURE__ */ h(Icon, { name: "warning", size: 15, strokeWidth: 1.7 }), /* @__PURE__ */ h("span", null, props.labels?.replacedBy ? /* @__PURE__ */ h("a", { href: props.replacedBy.href || "#" }, props.labels.replacedBy(props.replacedBy.text)) : /* @__PURE__ */ h(React15.Fragment, null, "\u0412 \u044D\u0442\u043E\u043C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435 \u0437\u0430\u043C\u0435\u043D\u0435\u043D\u043E \u043F\u0440\u0430\u0432\u0438\u043B\u043E\u043C", " ", /* @__PURE__ */ h("a", { href: props.replacedBy.href || "#" }, "\xAB" + props.replacedBy.text + "\xBB")))) : null;
    var comments = (props.comments || []).length ? /* @__PURE__ */ h("ul", { className: "kms-result__comments", "aria-label": "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u043A \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0443" }, props.comments?.map(function(c, i) {
      return /* @__PURE__ */ h("li", { key: i, className: "kms-comment" }, /* @__PURE__ */ h(Avatar, { initial: (c.author || "?").charAt(0), size: 20 }), /* @__PURE__ */ h("div", { className: "kms-comment__body" }, /* @__PURE__ */ h("span", { className: "kms-comment__meta" }, /* @__PURE__ */ h("b", null, c.author), " \xB7 ", c.visibility === "private" ? /* @__PURE__ */ h(Fragment2, null, /* @__PURE__ */ h(Icon, { name: "lock", size: 12, strokeWidth: 1.8 }), " " + (props.labels?.private || "\u0432\u0438\u0434\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0432\u0430\u043C")) : props.labels?.group || "\u0434\u043B\u044F \u0433\u0440\u0443\u043F\u043F\u044B"), /* @__PURE__ */ h("span", null, renderMarked(c.text))));
    })) : null;
    var refs = (props.references || []).length ? /* @__PURE__ */ h("p", { className: "kms-result__refs" }, /* @__PURE__ */ h("span", { className: "kms-result__label" }, props.labels?.references || "\u0421\u0441\u044B\u043B\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442"), props.references?.map(function(r, i) {
      return /* @__PURE__ */ h(RelationChip, { key: i, href: r.href }, r.text);
    })) : null;
    var text = (external || props.expandedText) && (props.text || props.expandedText) ? /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-result__text", !expanded && "kms-result__text--clamped"),
        id: id + "-text",
        lang: props.textLang || props.lang
      },
      renderMarkdown(props.text || props.expandedText)
    ) : null;
    var openAction = external ? /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        size: "sm",
        icon: "externalLink",
        href: props.href || "#",
        target: props.externalTab ? "_blank" : void 0
      },
      props.openLabel || "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 " + props.service
    ) : /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", href: props.href || "#" }, props.openLabel || "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0435");
    var disclosure = text ? /* @__PURE__ */ h(
      Button,
      {
        variant: "text",
        expanded,
        controls: id + "-text",
        onClick: function() {
          if (props.onExpandedChange) props.onExpandedChange(!expanded);
          else setExpanded(!expanded);
        }
      },
      expanded ? props.labels?.collapse || "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u0442\u0435\u043A\u0441\u0442" : props.labels?.expand || "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E"
    ) : null;
    var actions = /* @__PURE__ */ h("div", { className: "kms-result__actions" }, props.onExpandedChange && disclosure, openAction, !props.onExpandedChange && disclosure, props.extraAction);
    return /* @__PURE__ */ h(
      "article",
      {
        className: cx(
          "kms-result",
          (props.replaces || props.houseRule) && "kms-result--rule",
          external && "kms-result--external"
        ),
        "aria-labelledby": id
      },
      /* @__PURE__ */ h("div", { className: "kms-result__main" }, /* @__PURE__ */ h("div", { className: "kms-result__meta" }, badge, props.source ? /* @__PURE__ */ h("span", { className: "kms-result__source" }, renderSubtitle(props.source)) : null, props.callNumber ? /* @__PURE__ */ h("span", { className: "kms-result__locator" }, props.callNumber) : null), /* @__PURE__ */ h("h3", { id, className: "kms-result__title", lang: props.titleLang || props.lang }, /* @__PURE__ */ h(
        "a",
        {
          href: props.href || "#",
          target: props.externalTab ? "_blank" : void 0,
          rel: props.externalTab ? "noopener noreferrer" : void 0
        },
        props.title
      )), replaces, replacedBy, props.excerpt ? /* @__PURE__ */ h("p", { className: "kms-result__excerpt", lang: props.lang }, renderMarked(props.excerpt)) : null, matchNote, text, comments, refs, actions)
    );
  }

  // packages/ui/src/SearchResults/index.tsx
  function SearchResults(props) {
    return /* @__PURE__ */ h("ol", { className: "kms-results", "aria-label": props.label || "\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u043F\u043E\u0438\u0441\u043A\u0430" }, (props.items || []).map(function(it, i) {
      return /* @__PURE__ */ h("li", { key: i }, h(SearchResult, it));
    }));
  }

  // packages/ui/src/Notice/index.tsx
  function Notice(props) {
    var tone = props.tone || "info";
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-notice", "kms-notice--" + tone),
        role: tone === "warning" ? "alert" : "status"
      },
      /* @__PURE__ */ h(
        Icon,
        {
          name: props.icon || (tone === "warning" ? "warning" : "search"),
          size: 20,
          strokeWidth: 1.7,
          className: "kms-notice__icon"
        }
      ),
      /* @__PURE__ */ h("div", { className: "kms-notice__text" }, /* @__PURE__ */ h("p", { className: "kms-notice__title" }, props.title), props.description ? /* @__PURE__ */ h("p", { className: "kms-notice__desc" }, props.description) : null),
      props.children ? /* @__PURE__ */ h("div", { className: "kms-notice__actions" }, props.children) : null,
      props.dismissible ? /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "close",
          iconOnly: true,
          ariaLabel: props.dismissLabel || "\u0421\u043A\u0440\u044B\u0442\u044C \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435",
          className: "kms-notice__close",
          onClick: props.onDismiss
        }
      ) : null
    );
  }

  // packages/ui/src/PageHeader/index.tsx
  var React16 = __toESM(require_react(), 1);
  var SAVE_STATES = {
    saved: { icon: "check", text: "\u0421\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u043E" },
    saving: { icon: "refresh", text: "\u0421\u043E\u0445\u0440\u0430\u043D\u044F\u0435\u0442\u0441\u044F\u2026" },
    offline: { icon: "cloudOff", text: "\u041D\u0435\u0442 \u0441\u0432\u044F\u0437\u0438. \u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F, \u043A\u043E\u0433\u0434\u0430 \u043E\u043D\u0430 \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F" }
  };
  function TitleInput(props) {
    var initial = React16.useRef(props.title || "");
    return /* @__PURE__ */ h(
      "input",
      {
        className: "kms-titleinput",
        "aria-label": props.label || "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
        placeholder: props.placeholder,
        maxLength: 150,
        ...props.onChange ? { value: props.title || "", onChange: (event) => props.onChange?.(event.target.value) } : { defaultValue: props.title },
        onFocus: function(event) {
          initial.current = event.currentTarget.value;
        },
        onKeyDown: function(event) {
          if (event.key === "Enter") {
            event.preventDefault();
            event.currentTarget.blur();
          } else if (event.key === "Escape") {
            props.onChange?.(initial.current);
            event.currentTarget.value = initial.current;
            event.currentTarget.blur();
          }
        },
        onBlur: function(event) {
          var value = event.currentTarget.value.trim();
          if (!value) {
            props.onChange?.(initial.current);
            event.currentTarget.value = initial.current;
            return;
          }
          if (value !== initial.current) props.onCommit?.(value);
        }
      }
    );
  }
  function PageHeader(props) {
    var save = props.save ? SAVE_STATES[props.save] : null;
    var boardLayout = props.layout === "board";
    var title = /* @__PURE__ */ h(
      "h1",
      {
        className: cx(
          "kms-pagetitle",
          props.placeholder && !props.title && !props.titleEditable && "kms-pagetitle--empty"
        )
      },
      props.titleEditable ? /* @__PURE__ */ h(
        TitleInput,
        {
          title: props.title,
          label: props.titleLabel,
          placeholder: props.placeholder,
          onChange: props.onTitleChange,
          onCommit: props.onTitleCommit
        }
      ) : props.title || props.placeholder
    );
    var breadcrumbs = props.breadcrumbs ? /* @__PURE__ */ h(Breadcrumbs, { items: props.breadcrumbs }) : null;
    var nav = boardLayout && props.navigationHref ? /* @__PURE__ */ h(
      Button,
      {
        variant: "ghost",
        icon: props.navigationOpen ? "sidebarCollapse" : "sidebarExpand",
        iconOnly: true,
        ariaLabel: props.navigationOpen ? "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430" : "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430",
        expanded: !!props.navigationOpen,
        href: props.navigationHref,
        onClick: props.onNavigation
      }
    ) : null;
    return /* @__PURE__ */ h("header", { className: cx("kms-pagehead", boardLayout && "kms-pagehead--board") }, /* @__PURE__ */ h("div", { className: "kms-pagehead__bar" }, boardLayout ? /* @__PURE__ */ h("div", { className: "kms-pagehead__board-name" }, nav, /* @__PURE__ */ h("div", { className: "kms-pagehead__board-title" }, title, props.backHref || breadcrumbs ? /* @__PURE__ */ h("div", { className: "kms-pagehead__board-path" }, props.backHref ? /* @__PURE__ */ h(
      Button,
      {
        variant: "text",
        size: "sm",
        icon: "chevronLeft",
        href: props.backHref,
        onClick: props.onBack,
        ariaLabel: "\u041A \u043F\u043B\u0430\u043D\u0443 \u0441\u0435\u0441\u0441\u0438\u0438"
      },
      "\u041A \u043F\u043B\u0430\u043D\u0443"
    ) : null, breadcrumbs) : null)) : breadcrumbs || /* @__PURE__ */ h("span", null), /* @__PURE__ */ h("div", { className: "kms-pagehead__tools" }, boardLayout && props.modeLabel ? /* @__PURE__ */ h("span", { className: "kms-pagehead__board-mode" }, /* @__PURE__ */ h(Icon, { name: "eye", size: 15 }), props.modeLabel) : null, props.actions || props.children || null, save ? /* @__PURE__ */ h("span", { role: "status", className: cx("kms-savestate", "kms-savestate--" + props.save) }, /* @__PURE__ */ h(Icon, { name: save.icon, size: 15, strokeWidth: 1.8 }), save.text) : null, props.access === false ? null : /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        size: "sm",
        icon: props.accessIcon || "users",
        href: props.accessHref,
        onClick: props.onAccess,
        hasPopup: "dialog",
        expanded: props.accessHref ? !!props.accessOpen : props.accessOpen ? true : void 0
      },
      props.accessLabel || "\u0414\u043E\u0441\u0442\u0443\u043F"
    ), props.menu === false ? null : /* @__PURE__ */ h(
      Button,
      {
        variant: "ghost",
        icon: "dots",
        iconOnly: true,
        hasPopup: "menu",
        ariaLabel: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441\u043E \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435\u0439"
      }
    ))), boardLayout ? null : title, props.houseRule ? /* @__PURE__ */ h("p", { className: "kms-pagehead__rule" }, /* @__PURE__ */ h("span", { className: "kms-badge kms-badge--rule" }, "\u0414\u043E\u043C\u0430\u0448\u043D\u0435\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E"), " \u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442 ", props.houseRule.href ? /* @__PURE__ */ h("a", { href: props.houseRule.href, lang: props.houseRule.lang }, props.houseRule.text) : /* @__PURE__ */ h("span", { lang: props.houseRule.lang }, props.houseRule.text)) : null, props.meta ? /* @__PURE__ */ h("p", { className: "kms-pagehead__meta" }, renderSubtitle(props.meta)) : null);
  }

  // packages/ui/src/Block/index.tsx
  function BlockGutter(props) {
    return /* @__PURE__ */ h("div", { className: "kms-block__gutter" }, /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "kms-block__btn",
        "aria-label": "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A \u043D\u0438\u0436\u0435",
        tabIndex: -1
      },
      /* @__PURE__ */ h(Icon, { name: "plus", size: 16, strokeWidth: 1.8 })
    ), /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "kms-block__btn",
        "aria-label": "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0431\u043B\u043E\u043A\u043E\u043C. \u041F\u0435\u0440\u0435\u0442\u0430\u0449\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u043F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C",
        "aria-haspopup": "menu",
        "aria-expanded": props.menuOpen ? "true" : "false",
        tabIndex: -1,
        style: { cursor: "grab" }
      },
      /* @__PURE__ */ h(Icon, { name: "grip", size: 16 })
    ));
  }
  function Block(props) {
    var kind = props.kind || "p";
    var content;
    if (kind === "ul" || kind === "ol") {
      content = h(
        kind,
        { className: "kms-block__list" },
        (props.items || []).map(function(it, i) {
          return /* @__PURE__ */ h("li", { key: i }, renderParts(it));
        })
      );
    } else if (kind === "h2" || kind === "h3") {
      content = h(kind, { className: "kms-block__" + kind }, renderParts(props.content));
    } else if (kind === "custom") {
      content = props.children;
    } else {
      var empty = props.content === void 0 && !props.children;
      content = /* @__PURE__ */ h(
        "p",
        {
          className: cx("kms-block__p", empty && props.placeholder && "kms-block__p--empty"),
          "data-placeholder": empty ? props.placeholder : void 0
        },
        renderParts(props.content),
        props.children,
        props.caret ? /* @__PURE__ */ h("span", { className: "kms-caret", "aria-hidden": "true" }) : null
      );
    }
    var canChange = props.restricted && props.restricted.canChange !== false;
    var label = props.restricted ? canChange ? /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "kms-restricted__label",
        "aria-haspopup": "dialog",
        "aria-expanded": props.accessOpen ? "true" : "false",
        "aria-label": audienceLabel(props.restricted) + ". \u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C, \u043A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u0431\u043B\u043E\u043A"
      },
      /* @__PURE__ */ h(Icon, { name: "lock", size: 14, strokeWidth: 1.8 }),
      audienceLabel(props.restricted)
    ) : /* @__PURE__ */ h("span", { className: "kms-restricted__label kms-restricted__label--static" }, /* @__PURE__ */ h(Icon, { name: "lock", size: 14, strokeWidth: 1.8 }), audienceLabel(props.restricted)) : null;
    var inner = props.restricted ? /* @__PURE__ */ h("div", { className: "kms-restricted" }, label, /* @__PURE__ */ h("div", { className: "kms-restricted__body" }, content)) : content;
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx(
          "kms-block",
          props.active && "kms-block--active",
          props.selected && "kms-block--selected",
          props.restricted && "kms-block--restricted"
        ),
        style: props.style
      },
      props.editable ? /* @__PURE__ */ h(BlockGutter, { menuOpen: props.menuOpen }) : null,
      inner,
      props.popover ? /* @__PURE__ */ h("div", { className: "kms-block__popover" }, props.popover) : null
    );
  }

  // packages/ui/src/RoleMenu/index.tsx
  function RoleMenu(props) {
    var v = props.value || "none";
    function item(val, title, hint) {
      var on = v === val;
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          role: "menuitemradio",
          "aria-checked": Boolean(on),
          className: "kms-menuitem",
          "data-focused": (props.focus ? props.focus === val : on && props.focusChecked !== false) ? "true" : void 0,
          tabIndex: (props.focus ? props.focus === val : on) ? 0 : -1
        },
        on ? /* @__PURE__ */ h(Icon, { name: "check", size: 18, strokeWidth: 2, color: "var(--navy)" }) : /* @__PURE__ */ h("span", null),
        /* @__PURE__ */ h("span", null, /* @__PURE__ */ h("span", { className: "kms-menuitem__title" }, title), hint ? /* @__PURE__ */ h("span", { className: "kms-menuitem__hint" }, hint) : null)
      );
    }
    var phone = props.layout === "phone";
    return /* @__PURE__ */ h(
      "div",
      {
        role: "menu",
        "aria-label": "\u0420\u043E\u043B\u044C \u0441\u0441\u044B\u043B\u043A\u0438",
        className: cx("kms-menu", phone && "kms-menu--sheet"),
        style: phone ? void 0 : { width: 340 }
      },
      item("none", "\u0411\u0435\u0437 \u0440\u043E\u043B\u0438", "\u041E\u0431\u044B\u0447\u043D\u0430\u044F \u0446\u0438\u0442\u0430\u0442\u0430 \u0441 \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A."),
      item(
        "replaces",
        "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442",
        "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0441\u044F \u0434\u043E\u043C\u0430\u0448\u043D\u0438\u043C \u043F\u0440\u0430\u0432\u0438\u043B\u043E\u043C. \u0412 \u043F\u043E\u0438\u0441\u043A\u0435 \u043F\u043E \u044D\u0442\u043E\u043C\u0443 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0443 \u043E\u043D\u0430 \u0441\u0442\u043E\u0438\u0442 \u0432\u044B\u0448\u0435 \u043E\u0440\u0438\u0433\u0438\u043D\u0430\u043B\u0430."
      ),
      /* @__PURE__ */ h("p", { className: "kms-menu__foot" }, "\u0420\u043E\u043B\u044C \xAB\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442\xBB \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u043E\u0434\u0443\u043B\u044C \u041D\u0420\u0418.")
    );
  }

  // packages/ui/src/QuoteBlock/index.tsx
  function QuoteBlock(props) {
    var src = props.source || {};
    var replaces = props.role === "replaces";
    var srcText = src.kind === "reference" ? [
      /* @__PURE__ */ h("span", { key: "s", className: "kms-badge kms-badge--service" }, /* @__PURE__ */ h(Icon, { name: "externalLink", size: 12, strokeWidth: 1.8 }), "\u0421\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A " + (src.service || "")),
      " ",
      src.title
    ] : [
      /* @__PURE__ */ h(Icon, { key: "i", name: "pdf", size: 15, strokeWidth: 1.6 }),
      " ",
      src.file,
      src.page ? " \xB7 \u0441. " + src.page : null
    ];
    if (src.kind === "reference" && src.lang)
      srcText[2] = /* @__PURE__ */ h("span", { key: "t", lang: src.lang }, src.title);
    var srcName = src.kind === "reference" ? (src.service || "") + " \xB7 " + (src.title || "") : (src.file || "") + (src.page ? ", \u0441. " + src.page : "");
    var roleControl = props.editable ? /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: cx("kms-rolebtn", replaces && "kms-rolebtn--on"),
        "aria-haspopup": "menu",
        "aria-expanded": props.roleMenuOpen ? "true" : "false",
        "aria-label": "\u0420\u043E\u043B\u044C \u0446\u0438\u0442\u0430\u0442\u044B \u0438\u0437 " + srcName + ": " + (replaces ? "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442" : "\u043D\u0435\u0442")
      },
      "\u0420\u043E\u043B\u044C: ",
      /* @__PURE__ */ h("b", null, replaces ? "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442" : "\u043D\u0435\u0442"),
      /* @__PURE__ */ h(Icon, { name: "chevronDown", size: 14, strokeWidth: 1.8 })
    ) : replaces ? /* @__PURE__ */ h("span", { className: "kms-badge kms-badge--rule" }, "\u0417\u0430\u043C\u0435\u043D\u044F\u0435\u0442") : null;
    var quote = /* @__PURE__ */ h("figure", { className: cx("kms-quote", replaces && "kms-quote--replaces") }, /* @__PURE__ */ h(Icon, { name: "quote", size: 20, strokeWidth: 1.6, className: "kms-quote__mark" }), /* @__PURE__ */ h("blockquote", { className: "kms-quote__text", lang: props.lang, cite: src.href }, renderParts(props.excerpt)), /* @__PURE__ */ h("figcaption", { className: "kms-quote__foot" }, /* @__PURE__ */ h("span", { className: "kms-quote__src" }, srcText), /* @__PURE__ */ h("a", { href: src.href || "#", className: "kms-quote__open" }, src.kind === "reference" ? "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435" : "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0432 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0435", src.kind === "reference" ? /* @__PURE__ */ h(Icon, { name: "externalLink", size: 13, strokeWidth: 1.8 }) : null), roleControl ? /* @__PURE__ */ h("span", { className: "kms-quote__role" }, roleControl) : null), props.roleMenuOpen ? /* @__PURE__ */ h("div", { className: "kms-quote__menu" }, /* @__PURE__ */ h(RoleMenu, { value: props.role, focus: props.roleFocus })) : null);
    return /* @__PURE__ */ h(
      Block,
      {
        kind: "custom",
        editable: props.editable,
        active: props.active,
        restricted: props.restricted
      },
      quote
    );
  }

  // packages/ui/src/Attachment/index.tsx
  function Attachment(props) {
    var state = props.state || "ready";
    var err = state === "error";
    return /* @__PURE__ */ h(Block, { kind: "custom", editable: props.editable, active: props.active }, /* @__PURE__ */ h("div", { className: cx("kms-attach", err && "kms-attach--error") }, /* @__PURE__ */ h(
      Icon,
      {
        name: err ? "warning" : props.icon || "pdf",
        size: 22,
        strokeWidth: 1.5,
        className: "kms-attach__icon"
      }
    ), /* @__PURE__ */ h("div", { className: "kms-attach__text" }, state === "ready" ? /* @__PURE__ */ h("a", { href: props.href || "#", className: "kms-attach__name" }, props.name) : /* @__PURE__ */ h("span", { className: "kms-attach__name" }, props.name), /* @__PURE__ */ h("span", { className: "kms-attach__meta", role: state === "ready" ? void 0 : "status" }, state === "uploading" ? "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F\u2026 " + (props.progress || 0) + "%" : err ? props.error || "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0444\u0430\u0439\u043B." : renderSubtitle(props.meta)), state === "uploading" ? /* @__PURE__ */ h("span", { className: "kms-attach__bar", "aria-hidden": "true" }, /* @__PURE__ */ h("span", { style: { width: (props.progress || 0) + "%" } })) : null), err ? /* @__PURE__ */ h("div", { className: "kms-attach__actions" }, /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: "refresh", onClick: props.onRetry }, "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C"), /* @__PURE__ */ h(Button, { variant: "text", onClick: props.onRemove }, "\u0423\u0431\u0440\u0430\u0442\u044C")) : state === "ready" ? /* @__PURE__ */ h("a", { href: props.href || "#", className: "kms-attach__open" }, props.openLabel || "\u041E\u0442\u043A\u0440\u044B\u0442\u044C") : null));
  }

  // packages/ui/src/ChildPages/index.tsx
  function ChildPages(props) {
    return /* @__PURE__ */ h(Block, { kind: "custom", editable: props.editable, active: props.active }, /* @__PURE__ */ h("ul", { className: "kms-children", "aria-label": props.label || "\u0412\u043B\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" }, (props.items || []).map(function(it, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("a", { href: it.href || "#", className: "kms-child" }, /* @__PURE__ */ h(Icon, { name: it.icon || "page", size: 18, strokeWidth: 1.5, color: "var(--navy)" }), /* @__PURE__ */ h("span", { className: "kms-child__title" }, it.title), it.meta ? /* @__PURE__ */ h("span", { className: "kms-child__meta" }, it.meta) : null));
    })));
  }

  // packages/ui/src/LinkedView/index.tsx
  var React17 = __toESM(require_react(), 1);
  function LinkedView(props) {
    var id = React17.useId ? React17.useId() : "kms-lv";
    var body;
    if (props.state === "noaccess") return null;
    if (props.state === "empty") {
      body = /* @__PURE__ */ h("p", { className: "kms-note", style: { padding: "12px 0" } }, props.emptyText || "\u041D\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043F\u043E\u0434 \u044D\u0442\u043E\u0442 \u0444\u0438\u043B\u044C\u0442\u0440.");
    } else if (props.layout === "cards") {
      body = /* @__PURE__ */ h("ul", { className: "kms-lvcards" }, (props.cards || []).map(function(c, i) {
        return /* @__PURE__ */ h("li", { key: i }, h(RecordCard, c));
      }));
    } else {
      body = /* @__PURE__ */ h(
        DataTable,
        {
          columns: props.columns ?? [],
          rows: props.rows ?? [],
          count: props.count,
          footer: props.footer,
          newLabel: props.newLabel,
          minWidth: props.minWidth,
          flush: false,
          layout: props.layout === "phone" ? "phone" : void 0
        }
      );
    }
    return /* @__PURE__ */ h(Block, { kind: "custom", editable: props.editable, active: props.active }, /* @__PURE__ */ h("section", { className: "kms-linkedview", "aria-labelledby": id }, /* @__PURE__ */ h("div", { className: "kms-linkedview__head" }, /* @__PURE__ */ h("h3", { id, className: "kms-linkedview__title" }, /* @__PURE__ */ h(Icon, { name: "database", size: 16, strokeWidth: 1.6, color: "var(--navy)" }), props.href === null ? props.title : /* @__PURE__ */ h("a", { href: props.href || "#" }, props.title)), props.subtitle ? /* @__PURE__ */ h("span", { className: "kms-linkedview__sub" }, renderSubtitle(props.subtitle)) : null), props.hiddenFor ? /* @__PURE__ */ h("p", { className: "kms-note kms-linkedview__hidden" }, /* @__PURE__ */ h(Icon, { name: "lock", color: "var(--restricted-ink)" }), props.hiddenFor) : null, body));
  }

  // packages/ui/src/Backlinks/index.tsx
  var React18 = __toESM(require_react(), 1);
  function Backlinks(props) {
    var id = React18.useId ? React18.useId() : "kms-bl";
    var items = props.items || [];
    return /* @__PURE__ */ h("section", { className: "kms-backlinks", "aria-labelledby": id }, /* @__PURE__ */ h("h2", { id, className: "kms-backlinks__title" }, props.title || "\u0421\u0441\u044B\u043B\u0430\u044E\u0442\u0441\u044F \u043D\u0430 \u044D\u0442\u0443 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443", /* @__PURE__ */ h("span", { className: "kms-chip__count" }, String(items.length))), items.length ? /* @__PURE__ */ h("ul", null, items.map(function(it, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("a", { href: it.href || "#", className: "kms-pagelink" }, /* @__PURE__ */ h(Icon, { name: it.icon || "page", size: 15, strokeWidth: 1.6 }), it.title), it.context ? /* @__PURE__ */ h("span", { className: "kms-backlinks__ctx" }, " \u2014 ", it.context) : null);
    })) : /* @__PURE__ */ h("p", { className: "kms-note" }, props.emptyText || "\u0414\u0440\u0443\u0433\u0438\u0445 \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u0441\u044E\u0434\u0430 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442."));
  }

  // packages/ui/src/SheetMenu/index.tsx
  function SheetMenu(props) {
    var plain = !(props.items || []).some(function(it) {
      return it.icon;
    });
    return /* @__PURE__ */ h(
      "ul",
      {
        className: cx("kms-sheetmenu", plain && "kms-sheetmenu--plain"),
        role: "menu",
        "aria-label": props.label
      },
      (props.items || []).map(function(it, i) {
        if (it.separator) return /* @__PURE__ */ h("li", { key: i, role: "separator", className: "kms-sheetmenu__sep" });
        if (it.heading)
          return /* @__PURE__ */ h("li", { key: i, role: "presentation", className: "kms-sheetmenu__heading" }, it.heading);
        return /* @__PURE__ */ h("li", { key: i, role: "none" }, h(
          it.href ? "a" : "button",
          {
            type: it.href ? void 0 : "button",
            href: it.href,
            role: it.checked === void 0 ? "menuitem" : "menuitemradio",
            "aria-checked": it.checked === void 0 ? void 0 : String(!!it.checked),
            "aria-disabled": it.unavailable ? "true" : void 0,
            className: cx(
              "kms-sheetmenu__item",
              it.danger && "kms-sheetmenu__item--danger",
              it.unavailable && "kms-sheetmenu__item--unavailable"
            )
          },
          it.icon ? /* @__PURE__ */ h(Icon, { name: it.icon, size: 20 }) : plain ? null : /* @__PURE__ */ h("span", { "aria-hidden": "true" }),
          /* @__PURE__ */ h("span", { className: "kms-sheetmenu__text" }, /* @__PURE__ */ h("span", { className: "kms-sheetmenu__label" }, it.label), it.hint ? /* @__PURE__ */ h("span", { className: "kms-sheetmenu__hint" }, it.hint) : null),
          it.checked ? /* @__PURE__ */ h(Icon, { name: "check", size: 18 }) : it.chevron ? /* @__PURE__ */ h(Icon, { name: "chevronRight", size: 18 }) : it.meta ? /* @__PURE__ */ h("span", { className: "kms-sheetmenu__meta" }, it.meta) : /* @__PURE__ */ h("span", null)
        ));
      })
    );
  }

  // packages/ui/src/BlockMenu/index.tsx
  function BlockMenu(props) {
    if (props.layout === "phone")
      return /* @__PURE__ */ h(
        SheetMenu,
        {
          label: props.label || "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0431\u043B\u043E\u043A\u043E\u043C",
          items: [
            { icon: "text", label: "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438\u0442\u044C \u0432\u2026", chevron: true },
            { icon: "lock", label: "\u041A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u0431\u043B\u043E\u043A\u2026", chevron: true },
            { icon: "copy", label: "\u0414\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C" },
            { icon: "link", label: "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0431\u043B\u043E\u043A" },
            { separator: true },
            { icon: "arrowUp", label: "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u044B\u0448\u0435", unavailable: props.first },
            { icon: "arrowDown", label: "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0438\u0436\u0435", unavailable: props.last },
            { separator: true },
            { icon: "trash", label: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0431\u043B\u043E\u043A", danger: true }
          ]
        }
      );
    function item(action, icon, label, extra) {
      return h(
        "button",
        Object.assign(
          {
            type: "button",
            role: "menuitem",
            className: "kms-menuitem",
            tabIndex: -1,
            onClick: props.onAction ? () => props.onAction?.(action) : void 0
          },
          extra
        ),
        /* @__PURE__ */ h(
          Icon,
          {
            name: icon,
            size: 16,
            color: extra && extra.danger ? "var(--danger)" : "var(--navy)",
            strokeWidth: 1.7
          }
        ),
        label
      );
    }
    return /* @__PURE__ */ h(
      "div",
      {
        role: "menu",
        "aria-label": props.label || "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0431\u043B\u043E\u043A\u043E\u043C",
        className: "kms-menu kms-menu--compact",
        style: { width: 260 }
      },
      props.canConvert !== false && item("convert", "text", "\u041F\u0440\u0435\u0432\u0440\u0430\u0442\u0438\u0442\u044C \u0432\u2026", { "aria-haspopup": "menu" }),
      props.canChangeAudience !== false && item("access", "lock", "\u041A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u0431\u043B\u043E\u043A\u2026", {
        "aria-haspopup": "dialog",
        "data-focused": props.focusAccess ? "true" : void 0
      }),
      item("duplicate", "copy", "\u0414\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u0442\u044C"),
      props.copyBlock && item("copy", "copy", "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0431\u043B\u043E\u043A"),
      item("link", "link", "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0431\u043B\u043E\u043A"),
      /* @__PURE__ */ h("div", { role: "separator", className: "kms-menu__sep" }),
      item("moveUp", "arrowUp", "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u0432\u044B\u0448\u0435", { disabled: props.first }),
      item("moveDown", "arrowDown", "\u041F\u0435\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0442\u044C \u043D\u0438\u0436\u0435", { disabled: props.last }),
      /* @__PURE__ */ h("div", { role: "separator", className: "kms-menu__sep" }),
      /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          role: "menuitem",
          className: "kms-menuitem kms-menuitem--danger",
          tabIndex: -1,
          onClick: props.onAction ? () => props.onAction?.("delete") : void 0
        },
        /* @__PURE__ */ h(Icon, { name: "trash", size: 16, strokeWidth: 1.7 }),
        "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0431\u043B\u043E\u043A"
      )
    );
  }

  // packages/ui/src/InsertMenu/index.tsx
  var INSERT_GROUPS = [
    {
      label: "\u0422\u0435\u043A\u0441\u0442",
      items: [
        { icon: "text", title: "\u0422\u0435\u043A\u0441\u0442" },
        { icon: "heading", title: "\u0417\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A" },
        { icon: "list", title: "\u0421\u043F\u0438\u0441\u043E\u043A" },
        { icon: "listOrdered", title: "\u041D\u0443\u043C\u0435\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0441\u043F\u0438\u0441\u043E\u043A" },
        {
          icon: "quote",
          title: "\u0426\u0438\u0442\u0430\u0442\u0430",
          hint: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442 PDF \u0438\u043B\u0438 \u0441\u0442\u0430\u0442\u044C\u044E \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430"
        }
      ]
    },
    {
      label: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B \u0438 \u0434\u0430\u043D\u043D\u044B\u0435",
      items: [
        { icon: "page", title: "\u0412\u043B\u043E\u0436\u0435\u043D\u043D\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430" },
        { icon: "link", title: "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443", hint: "\u0418\u043B\u0438 \u043D\u0430\u0431\u0435\u0440\u0438\u0442\u0435 \xAB@\xBB \u0432 \u0442\u0435\u043A\u0441\u0442\u0435" },
        {
          icon: "database",
          title: "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u043E\u0435 \u043F\u0440\u0435\u0434\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
          hint: "\u0422\u0430\u0431\u043B\u0438\u0446\u0430 \u0438\u0437 \u0431\u0430\u0437\u044B \u0441\u043E \u0441\u0432\u043E\u0438\u043C \u0444\u0438\u043B\u044C\u0442\u0440\u043E\u043C"
        },
        { icon: "paperclip", title: "\u0424\u0430\u0439\u043B", hint: "\u0417\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0438\u043B\u0438 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0444\u0430\u0439\u043B\u043E\u0432 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430" }
      ]
    }
  ];
  function InsertMenu(props) {
    var q = (props.query || "").toLowerCase();
    var focused = props.focused || 0;
    var n = -1;
    var menuGroups = props.recordCards ? INSERT_GROUPS.concat([
      {
        label: "\u0417\u0430\u043F\u0438\u0441\u0438",
        items: [
          { icon: "card", title: "\u041A\u0430\u0440\u0442\u043E\u0447\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0438", hint: "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0443\u044E \u0437\u0430\u043F\u0438\u0441\u044C \u0438\u0437 \u0431\u0430\u0437\u044B" }
        ]
      }
    ]) : INSERT_GROUPS;
    if (props.moduleBlocks)
      menuGroups = menuGroups.concat([
        {
          label: "\u041C\u043E\u0434\u0443\u043B\u044C \u041D\u0420\u0418",
          items: [
            {
              icon: "dice",
              title: "\u0411\u0440\u043E\u0441\u043E\u043A \u043A\u0443\u0431\u0438\u043A\u043E\u0432",
              hint: "\u0411\u0440\u043E\u0441\u043E\u043A \u043F\u043E \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u044E NdM+K \u0441 \u0438\u0441\u0442\u043E\u0440\u0438\u0435\u0439",
              href: props.diceHref
            }
          ]
        }
      ]);
    var groups = menuGroups.map(function(g) {
      return {
        label: g.label,
        items: g.items.filter(function(it) {
          return !q || it.title.toLowerCase().indexOf(q) >= 0;
        })
      };
    }).filter(function(g) {
      return g.items.length;
    });
    var phone = props.layout === "phone";
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-menu kms-insert", phone && "kms-menu--sheet"),
        style: phone ? void 0 : { width: 320 }
      },
      /* @__PURE__ */ h("p", { className: "kms-insert__query" }, "/", props.query ? null : " ", props.query || /* @__PURE__ */ h("span", { className: "kms-insert__hint" }, "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0442\u0438\u043F \u0431\u043B\u043E\u043A\u0430 \u0438\u043B\u0438 \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0439\u0442\u0435 \u043F\u0435\u0447\u0430\u0442\u0430\u0442\u044C")),
      groups.length ? /* @__PURE__ */ h("div", { role: "listbox", "aria-label": "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A" }, groups.map(function(g) {
        return /* @__PURE__ */ h("div", { key: g.label, role: "group", "aria-label": g.label }, /* @__PURE__ */ h("p", { className: "kms-insert__group", "aria-hidden": "true" }, g.label), g.items.map(function(it) {
          n++;
          return h(
            it.href ? "a" : "div",
            {
              href: it.href,
              key: it.title,
              role: "option",
              "aria-selected": String(n === focused),
              className: "kms-menuitem",
              "data-focused": n === focused ? "true" : void 0
            },
            /* @__PURE__ */ h(Icon, { name: it.icon, size: 20, color: "var(--navy)", strokeWidth: 1.5 }),
            /* @__PURE__ */ h("span", null, /* @__PURE__ */ h("span", { className: "kms-menuitem__title" }, it.title), it.hint ? /* @__PURE__ */ h("span", { className: "kms-menuitem__hint" }, it.hint) : null)
          );
        }));
      })) : /* @__PURE__ */ h("p", { className: "kms-note", style: { padding: "8px 10px" } }, "\u041D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u0431\u043B\u043E\u043A\u0430. \u041D\u0430\u0436\u043C\u0438\u0442\u0435 Esc, \u0447\u0442\u043E\u0431\u044B \u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \xAB/\xBB \u0432 \u0442\u0435\u043A\u0441\u0442\u0435."),
      phone ? null : /* @__PURE__ */ h("p", { className: "kms-menu__foot" }, "\u2191 \u2193 \u0432\u044B\u0431\u0440\u0430\u0442\u044C \xB7 Enter \u0432\u0441\u0442\u0430\u0432\u0438\u0442\u044C \xB7 Esc \u0437\u0430\u043A\u0440\u044B\u0442\u044C")
    );
  }

  // packages/ui/src/AccessPanel/index.tsx
  var React19 = __toESM(require_react(), 1);
  var ACCESS_LEVELS = ["\u041C\u043E\u0436\u0435\u0442 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C", "\u041C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C", "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430"];
  function AccessPanel(props) {
    var id = React19.useId ? React19.useId() : "kms-ap";
    var phone = props.layout === "phone";
    var inline = props.layout === "inline";
    var dialog = !phone && !inline;
    var addState = React19.useState("");
    var levels = props.levels || ACCESS_LEVELS;
    function levelControl(label, level, index, options) {
      if (props.onLevelChange)
        return /* @__PURE__ */ h(
          "select",
          {
            className: "kms-access__level kms-access__select",
            "aria-label": label,
            value: level,
            onChange: function(event) {
              props.onLevelChange(index, event.target.value);
            }
          },
          (options.indexOf(level) < 0 ? [level].concat(options) : options).map(function(o) {
            return /* @__PURE__ */ h("option", { key: o, value: o }, o);
          })
        );
      return /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          className: "kms-access__level",
          "aria-haspopup": "listbox",
          "aria-label": label + ": " + level
        },
        level,
        /* @__PURE__ */ h(Icon, { name: "chevronDown", size: 14, strokeWidth: 1.8 })
      );
    }
    return /* @__PURE__ */ h(
      "div",
      {
        role: dialog ? "dialog" : void 0,
        "aria-modal": props.modal && dialog ? "true" : void 0,
        "aria-labelledby": dialog ? id : void 0,
        className: cx(
          "kms-access",
          !inline && "kms-menu",
          phone && "kms-menu--sheet",
          inline && "kms-access--inline"
        ),
        style: props.style
      },
      !dialog ? null : /* @__PURE__ */ h("div", { className: "kms-access__head" }, /* @__PURE__ */ h("h2", { id, ref: props.headingRef, tabIndex: props.headingRef ? -1 : void 0, className: "kms-access__title" }, props.title || "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435"), /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "close",
          iconOnly: true,
          ariaLabel: props.closeHref ? "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u0430" : "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
          href: props.closeHref,
          onClick: props.onClose
        }
      )),
      props.inherited ? /* @__PURE__ */ h("p", { className: "kms-access__note" }, props.inherited) : null,
      props.readOnly ? null : /* @__PURE__ */ h("div", { className: "kms-access__add" }, /* @__PURE__ */ h("label", { className: "kms-access__addlabel", htmlFor: id + "-add" }, props.addLabel || "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430"), /* @__PURE__ */ h(
        "input",
        {
          id: id + "-add",
          className: "kms-access__input",
          placeholder: props.addPlaceholder || "\u0418\u043C\u044F \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0430 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430",
          list: props.addOptions ? id + "-options" : void 0,
          value: props.onAdd ? addState[0] : void 0,
          onChange: props.onAdd ? function(event) {
            addState[1](event.target.value);
          } : void 0,
          onKeyDown: props.onAdd ? function(event) {
            if (event.key === "Enter" && addState[0].trim()) {
              event.preventDefault();
              props.onAdd(addState[0].trim());
              addState[1]("");
            }
          } : void 0
        }
      ), props.addOptions ? /* @__PURE__ */ h("datalist", { id: id + "-options" }, props.addOptions.map(function(o) {
        return /* @__PURE__ */ h("option", { key: o, value: o });
      })) : null, /* @__PURE__ */ h(
        Button,
        {
          size: "sm",
          onClick: props.onAdd ? function() {
            if (!addState[0].trim()) return;
            props.onAdd(addState[0].trim());
            addState[1]("");
          } : void 0
        },
        "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C"
      )),
      /* @__PURE__ */ h("ul", { className: "kms-access__list", "aria-label": "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u043C" }, (props.members || []).map(function(m, i) {
        return /* @__PURE__ */ h("li", { key: i, className: "kms-access__row" }, /* @__PURE__ */ h(
          Avatar,
          {
            initial: m.initial || m.name.charAt(0),
            size: 28,
            tone: m.you ? "amber" : "navy"
          }
        ), /* @__PURE__ */ h("span", { className: "kms-access__who" }, /* @__PURE__ */ h("span", { className: "kms-access__name" }, m.name, m.you ? " (\u0432\u044B)" : ""), m.hint ? /* @__PURE__ */ h("span", { className: "kms-access__hint" }, m.hint) : null), m.fixed || props.readOnly ? /* @__PURE__ */ h("span", { className: "kms-access__level kms-access__level--fixed" }, m.level) : levelControl("\u0414\u043E\u0441\u0442\u0443\u043F \u0434\u043B\u044F " + m.name, m.level, i, levels));
      })),
      props.general ? /* @__PURE__ */ h("div", { className: "kms-access__general" }, /* @__PURE__ */ h(Icon, { name: "users", size: 18, strokeWidth: 1.6, color: "var(--navy)" }), /* @__PURE__ */ h("span", { className: "kms-access__who" }, /* @__PURE__ */ h("span", { className: "kms-access__name" }, props.general.label), props.general.hint ? /* @__PURE__ */ h("span", { className: "kms-access__hint" }, props.general.hint) : null), props.readOnly ? /* @__PURE__ */ h("span", { className: "kms-access__level kms-access__level--fixed" }, props.general.level) : levelControl(
        props.general.label,
        props.general.level,
        "general",
        props.generalLevels || levels
      )) : null,
      props.footer ? /* @__PURE__ */ h("p", { className: "kms-access__note", style: { margin: 0 } }, props.footer) : null
    );
  }

  // packages/ui/src/BlockAccessPopover/index.tsx
  var React20 = __toESM(require_react(), 1);
  function BlockAccessPopover(props) {
    var id = React20.useId ? React20.useId() : "kms-ba";
    var phone = props.layout === "phone";
    return /* @__PURE__ */ h(
      "div",
      {
        role: phone ? void 0 : "dialog",
        "aria-labelledby": phone ? void 0 : id,
        className: cx("kms-menu kms-access", phone && "kms-menu--sheet"),
        style: phone ? props.style : Object.assign({ width: 340 }, props.style)
      },
      phone ? null : /* @__PURE__ */ h("div", { className: "kms-access__head" }, /* @__PURE__ */ h("h2", { id, className: "kms-access__title" }, "\u041A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u044D\u0442\u043E\u0442 \u0431\u043B\u043E\u043A"), /* @__PURE__ */ h(Button, { variant: "ghost", icon: "close", iconOnly: true, ariaLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C" })),
      /* @__PURE__ */ h("fieldset", { className: "kms-access__checks" }, /* @__PURE__ */ h("legend", { className: "kms-vh" }, "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0432\u0438\u0434\u044F\u0442 \u0431\u043B\u043E\u043A"), /* @__PURE__ */ h("label", { className: "kms-access__check" }, /* @__PURE__ */ h("input", { type: "radio", name: id + "-m", defaultChecked: !props.restricted }), /* @__PURE__ */ h("span", null, "\u0412\u0441\u0435, \u043A\u0442\u043E \u0432\u0438\u0434\u0438\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443")), /* @__PURE__ */ h("label", { className: "kms-access__check" }, /* @__PURE__ */ h("input", { type: "radio", name: id + "-m", defaultChecked: !!props.restricted }), /* @__PURE__ */ h("span", null, "\u0422\u043E\u043B\u044C\u043A\u043E \u0432\u044B\u0431\u0440\u0430\u043D\u043D\u044B\u0435 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438")), /* @__PURE__ */ h("ul", { className: "kms-access__sub" }, (props.members || []).map(function(m, i) {
        return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("label", { className: cx("kms-access__check", m.noAccess && "kms-access__check--off") }, /* @__PURE__ */ h(
          "input",
          {
            type: "checkbox",
            defaultChecked: m.checked,
            disabled: m.you || m.noAccess
          }
        ), /* @__PURE__ */ h(Avatar, { initial: m.name.charAt(0), size: 22, tone: m.you ? "amber" : "navy" }), /* @__PURE__ */ h("span", { className: "kms-access__who" }, /* @__PURE__ */ h("span", null, m.name, m.you ? " (" + (m.youNote || "\u0432\u044B") + ")" : ""), m.noAccess ? /* @__PURE__ */ h("span", { className: "kms-access__hint" }, "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435") : null)));
      }))),
      /* @__PURE__ */ h("p", { className: "kms-access__note", style: { margin: 0 } }, props.note || "\u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u043D\u0435 \u0443\u0432\u0438\u0434\u044F\u0442 \u0431\u043B\u043E\u043A \u0438 \u043D\u0435 \u0443\u0437\u043D\u0430\u044E\u0442 \u043E \u043D\u0451\u043C: \u043D\u0438 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435, \u043D\u0438 \u0432 \u043F\u043E\u0438\u0441\u043A\u0435, \u043D\u0438 \u0432 \u044D\u043A\u0441\u043F\u043E\u0440\u0442\u0435. \u0412\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430 \u0432\u0438\u0434\u0438\u0442 \u0432\u0441\u0435 \u0431\u043B\u043E\u043A\u0438.")
    );
  }

  // packages/ui/src/MobileBar/index.tsx
  function MobileBar(props) {
    function btn(icon, label, extra) {
      var href = extra && extra.href;
      return h(
        href ? "a" : "button",
        Object.assign(
          {
            type: href ? void 0 : "button",
            className: "kms-mobilebar__btn",
            "aria-label": label,
            title: label
          },
          extra
        ),
        /* @__PURE__ */ h(Icon, { name: icon ?? "page", size: 22 })
      );
    }
    if (props.title) {
      var back = props.back === false ? null : props.backHref ? /* @__PURE__ */ h(
        "a",
        {
          className: "kms-mobilebar__btn",
          href: props.backHref,
          "aria-label": props.backLabel || "\u041D\u0430\u0437\u0430\u0434",
          title: props.backLabel || "\u041D\u0430\u0437\u0430\u0434"
        },
        /* @__PURE__ */ h(Icon, { name: props.backIcon || "chevronLeft", size: 22 })
      ) : btn(props.backIcon || "chevronLeft", props.backLabel || "\u041D\u0430\u0437\u0430\u0434");
      return /* @__PURE__ */ h(
        "header",
        {
          className: cx(
            "kms-mobilebar",
            "kms-mobilebar--nested",
            props.light && "kms-mobilebar--light"
          )
        },
        back,
        /* @__PURE__ */ h("span", { className: "kms-mobilebar__heading" }, h(
          props.titleHeading ? "h1" : "span",
          { className: "kms-mobilebar__title" },
          props.title
        ), props.subtitle ? /* @__PURE__ */ h("span", { className: "kms-mobilebar__subtitle" }, props.subtitle) : null),
        (props.actions || []).slice(0, 2).map(function(a, i) {
          var extra = {
            key: i,
            href: a.href,
            "aria-pressed": a.pressed === void 0 ? void 0 : String(!!a.pressed),
            "aria-haspopup": a.popup ? "dialog" : void 0,
            "aria-expanded": a.expanded === void 0 ? void 0 : String(!!a.expanded)
          };
          return a.text ? h(
            a.href ? "a" : "button",
            Object.assign(
              { type: a.href ? void 0 : "button", className: "kms-mobilebar__text" },
              extra
            ),
            a.label
          ) : btn(a.icon, a.label, extra);
        }),
        props.more === false ? null : btn("dots", props.moreLabel || "\u0415\u0449\u0451", {
          "aria-haspopup": "menu",
          "aria-expanded": props.moreOpen ? "true" : "false"
        })
      );
    }
    return /* @__PURE__ */ h("header", { className: "kms-mobilebar" }, btn("menu", "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u043A\u043E\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C", {
      href: props.drawerHref,
      "aria-expanded": props.drawerOpen ? "true" : "false",
      "aria-haspopup": "dialog"
    }), props.switcher ? /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        className: "kms-mobilebar__heading kms-mobilebar__switcher",
        "aria-haspopup": "dialog",
        "aria-expanded": props.switcherOpen ? "true" : "false"
      },
      /* @__PURE__ */ h("span", { className: "kms-mobilebar__title" }, props.workspace, /* @__PURE__ */ h("span", { className: "kms-vh" }, " (\u0441\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E)")),
      /* @__PURE__ */ h(
        Icon,
        {
          name: props.switcherOpen ? "chevronUp" : "chevronDown",
          size: 18,
          strokeWidth: 1.8
        }
      )
    ) : /* @__PURE__ */ h("span", { className: "kms-mobilebar__heading" }, /* @__PURE__ */ h("span", { className: "kms-mobilebar__title" }, props.workspace)), props.search === false ? null : btn("search", "\u041F\u043E\u0438\u0441\u043A \u0432 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0435"));
  }

  // packages/ui/src/SheetActions/index.tsx
  var React21 = __toESM(require_react(), 1);
  function takeSlot(children, type) {
    const slot = [];
    const rest = [];
    function is(c) {
      if (!React21.isValidElement(c)) return false;
      if (c.type === type) return true;
      var inner = c.props && c.props.children;
      if (Array.isArray(inner)) inner = inner.length === 1 ? inner[0] : null;
      return React21.isValidElement(inner) && inner.type === type;
    }
    React21.Children.toArray(children).forEach(function(c) {
      (is(c) ? slot : rest).push(c);
    });
    return { slot, rest };
  }
  function SheetActions(props) {
    return /* @__PURE__ */ h("div", { className: cx("kms-sheet__actions", props.stack && "kms-sheet__actions--stack") }, props.children);
  }

  // packages/ui/src/MobileDrawer/index.tsx
  function MobileDrawer(props) {
    var parts = takeSlot(props.children, SidebarFooter);
    var footer = props.footer || (parts.slot.length ? parts.slot : null);
    var panel = /* @__PURE__ */ h(
      "nav",
      {
        className: "kms-mobiledrawer__panel",
        "aria-label": props.label || "\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0443"
      },
      /* @__PURE__ */ h("div", { className: "kms-mobiledrawer__head" }, /* @__PURE__ */ h("span", { className: "kms-sidebar__product" }, props.product || "KMS"), /* @__PURE__ */ h("span", { className: "kms-mobiledrawer__tools" }, props.create === false ? null : /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          className: "kms-mobilebar__btn",
          "aria-label": props.createLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C",
          title: props.createLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C"
        },
        /* @__PURE__ */ h(Icon, { name: "plus", size: 22 })
      ), h(
        props.closeHref ? "a" : "button",
        {
          href: props.closeHref,
          type: props.closeHref ? void 0 : "button",
          className: "kms-mobilebar__btn",
          "aria-label": "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u043A\u043E\u0432\u0443\u044E \u043F\u0430\u043D\u0435\u043B\u044C",
          title: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
        },
        /* @__PURE__ */ h(Icon, { name: "close", size: 22 })
      ))),
      props.header ? /* @__PURE__ */ h("div", { className: "kms-mobiledrawer__header" }, props.header) : null,
      /* @__PURE__ */ h("div", { className: "kms-mobiledrawer__scroll" }, parts.rest),
      footer ? /* @__PURE__ */ h("div", { className: "kms-mobiledrawer__footer" }, footer) : null
    );
    return /* @__PURE__ */ h(
      "div",
      {
        className: "kms-mobiledrawer",
        role: "dialog",
        "aria-modal": props.modal === false ? void 0 : "true",
        "aria-label": props.label || "\u041D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u044F \u043F\u043E \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0443",
        style: props.contained === false ? { position: "fixed" } : void 0
      },
      panel,
      /* @__PURE__ */ h("div", { className: "kms-mobiledrawer__scrim", "aria-hidden": "true" })
    );
  }

  // packages/ui/src/BottomSheet/index.tsx
  var React22 = __toESM(require_react(), 1);
  function BottomSheet(props) {
    var id = React22.useId ? React22.useId() : "kms-bs";
    var parts = takeSlot(props.children, SheetActions);
    var sheet = /* @__PURE__ */ h(
      "section",
      {
        role: props.role || "dialog",
        "aria-modal": props.modal === false ? void 0 : "true",
        "aria-labelledby": props.title ? id + "-t" : void 0,
        "aria-label": props.title ? void 0 : props.label,
        className: cx(
          "kms-sheet",
          props.full && "kms-sheet--full",
          props.flush && "kms-sheet--flush"
        ),
        style: props.style
      },
      /* @__PURE__ */ h("span", { className: "kms-sheet__grabber", "aria-hidden": "true" }),
      props.title ? /* @__PURE__ */ h("div", { className: "kms-sheet__head" }, props.backLabel ? h(
        props.backHref ? "a" : "button",
        {
          type: props.backHref ? void 0 : "button",
          href: props.backHref,
          className: "kms-mobilebar__btn kms-sheet__back",
          "aria-label": props.backLabel,
          title: props.backLabel
        },
        /* @__PURE__ */ h(Icon, { name: "chevronLeft", size: 22 })
      ) : null, /* @__PURE__ */ h("div", { className: "kms-sheet__titles" }, /* @__PURE__ */ h("h2", { id: id + "-t", className: "kms-sheet__title" }, props.title), props.description ? /* @__PURE__ */ h("p", { className: "kms-sheet__desc" }, renderParts(props.description)) : null), props.closable === false ? null : h(
        props.closeHref ? "a" : "button",
        {
          type: props.closeHref ? void 0 : "button",
          href: props.closeHref,
          className: "kms-mobilebar__btn kms-sheet__close",
          "aria-label": props.closeLabel || "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
          title: props.closeLabel || "\u0417\u0430\u043A\u0440\u044B\u0442\u044C"
        },
        /* @__PURE__ */ h(Icon, { name: "close", size: 22 })
      )) : null,
      /* @__PURE__ */ h("div", { className: "kms-sheet__body" }, parts.rest),
      parts.slot,
      props.actions ? /* @__PURE__ */ h(
        "div",
        {
          className: cx("kms-sheet__actions", props.stackActions && "kms-sheet__actions--stack")
        },
        props.actions
      ) : null
    );
    if (props.scrim === false) return sheet;
    return /* @__PURE__ */ h(
      "div",
      {
        className: "kms-sheet-layer",
        style: props.contained === false ? { position: "fixed" } : void 0
      },
      /* @__PURE__ */ h("div", { className: "kms-sheet-layer__scrim", "aria-hidden": "true" }),
      sheet
    );
  }

  // packages/ui/src/KeyboardBar/index.tsx
  function KeyboardBar(props) {
    var items = props.items || [
      { icon: "plus", label: "\u0412\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u043B\u043E\u043A" },
      { icon: "text", label: "\u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u043E\u0432\u0430\u0442\u044C \u0431\u043B\u043E\u043A" },
      { icon: "link", label: "\u0421\u0441\u044B\u043B\u043A\u0430" },
      { icon: "lock", label: "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0431\u043B\u043E\u043A\u0443" },
      { icon: "dots", label: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0431\u043B\u043E\u043A\u043E\u043C" }
    ];
    return /* @__PURE__ */ h(
      "div",
      {
        className: "kms-kbdbar",
        style: props.contained === false ? { position: "fixed" } : void 0
      },
      /* @__PURE__ */ h(
        "div",
        {
          role: "toolbar",
          "aria-label": props.label || "\u0420\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u043B\u043E\u043A\u0430",
          className: "kms-kbdbar__bar"
        },
        items.map(function(it, i) {
          return /* @__PURE__ */ h(
            "button",
            {
              key: i,
              type: "button",
              className: "kms-kbdbar__btn",
              "aria-label": it.label,
              title: it.label,
              "aria-pressed": it.pressed,
              "aria-haspopup": it.popup ? "dialog" : void 0
            },
            /* @__PURE__ */ h(Icon, { name: it.icon, size: 22 })
          );
        }),
        /* @__PURE__ */ h("span", { className: "kms-kbdbar__spacer" }),
        /* @__PURE__ */ h("button", { type: "button", className: "kms-kbdbar__done" }, props.doneLabel || "\u0413\u043E\u0442\u043E\u0432\u043E")
      ),
      props.keyboard === false ? null : /* @__PURE__ */ h("div", { className: "kms-kbdbar__keyboard", "aria-hidden": "true" }, ["\u0439\u0446\u0443\u043A\u0435\u043D\u0433\u0448\u0449\u0437\u0445", "\u0444\u044B\u0432\u0430\u043F\u0440\u043E\u043B\u0434\u0436\u044D", "\u044F\u0447\u0441\u043C\u0438\u0442\u044C\u0431\u044E"].map(function(row, r) {
        return /* @__PURE__ */ h("div", { key: r, className: "kms-kbdbar__row" }, row.split("").map(function(k, i) {
          return /* @__PURE__ */ h("span", { key: i, className: "kms-kbdbar__key" }, k);
        }));
      }), /* @__PURE__ */ h("div", { className: "kms-kbdbar__row" }, /* @__PURE__ */ h("span", { className: "kms-kbdbar__key kms-kbdbar__key--wide" }, "123"), /* @__PURE__ */ h("span", { className: "kms-kbdbar__key kms-kbdbar__key--space" }, "\u043F\u0440\u043E\u0431\u0435\u043B"), /* @__PURE__ */ h("span", { className: "kms-kbdbar__key kms-kbdbar__key--wide" }, "\u21B5")))
    );
  }

  // packages/ui/src/GoogleButton/index.tsx
  function GoogleButton(props) {
    var pending = props.state === "pending";
    return /* @__PURE__ */ h(Fragment2, null, /* @__PURE__ */ h(
      "button",
      {
        type: "button",
        ref: props.buttonRef,
        className: "kms-btn kms-btn--secondary kms-btn--lg kms-google",
        disabled: props.disabled,
        "aria-disabled": pending ? "true" : void 0,
        "aria-busy": pending ? "true" : void 0,
        onClick: pending ? void 0 : props.onClick
      },
      /* @__PURE__ */ h(Icon, { name: pending ? "refresh" : "google", size: 20, strokeWidth: 2 }),
      pending ? props.pendingLabel || "\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u043E\u043A\u043D\u043E Google\u2026" : props.children || "\u0412\u043E\u0439\u0442\u0438 \u0447\u0435\u0440\u0435\u0437 Google"
    ), /* @__PURE__ */ h("span", { role: "status", className: "kms-vh" }, pending ? "\u041E\u0442\u043A\u0440\u044B\u0442\u043E \u043E\u043A\u043D\u043E \u0432\u0445\u043E\u0434\u0430 Google. \u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u0435 \u0432\u0445\u043E\u0434 \u0432 \u043D\u0451\u043C." : ""));
  }

  // packages/ui/src/AuthCard/index.tsx
  var React23 = __toESM(require_react(), 1);
  function AuthCard(props) {
    var id = React23.useId ? React23.useId() : "kms-auth";
    var tone = props.tone || "default";
    return /* @__PURE__ */ h("div", { className: "kms-auth" }, props.brand === false ? null : /* @__PURE__ */ h("p", { className: "kms-auth__brand" }, /* @__PURE__ */ h("span", { className: "kms-auth__mark", "aria-hidden": "true" }, "K"), "KMS"), /* @__PURE__ */ h("section", { className: cx("kms-auth__card", "kms-auth__card--" + tone), "aria-labelledby": id }, props.icon ? /* @__PURE__ */ h(Icon, { name: props.icon, size: 26, strokeWidth: 1.5, className: "kms-auth__icon" }) : null, /* @__PURE__ */ h("h1", { id, className: "kms-auth__title" }, props.title), props.description ? /* @__PURE__ */ h("p", { className: "kms-auth__desc" }, renderParts(props.description)) : null, props.details ? /* @__PURE__ */ h("dl", { className: "kms-auth__details" }, props.details.map(function(d, i) {
      return /* @__PURE__ */ h(Fragment2, { key: i }, /* @__PURE__ */ h("dt", null, d.label), /* @__PURE__ */ h("dd", null, d.person ? /* @__PURE__ */ h(Person, { name: d.value, size: 22 }) : d.value));
    })) : null, props.account ? /* @__PURE__ */ h("div", { className: "kms-auth__account" }, /* @__PURE__ */ h(Avatar, { initial: (props.account.name || "?").charAt(0), size: 32, tone: "amber" }), /* @__PURE__ */ h("span", { className: "kms-auth__who" }, /* @__PURE__ */ h("span", { className: "kms-auth__name" }, props.account.name), /* @__PURE__ */ h("span", { className: "kms-auth__email" }, props.account.email)), props.account.switchLabel === false ? null : /* @__PURE__ */ h(Button, { variant: "text", onClick: props.onSwitchAccount }, props.account.switchLabel || "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0430\u043A\u043A\u0430\u0443\u043D\u0442")) : null, props.notice || null, props.children ? /* @__PURE__ */ h("div", { className: "kms-auth__actions" }, props.children) : null, props.foot ? /* @__PURE__ */ h("p", { className: "kms-auth__foot" }, renderParts(props.foot)) : null), props.after || null);
  }

  // packages/ui/src/WorkspaceList/index.tsx
  var React24 = __toESM(require_react(), 1);
  function WorkspaceList(props) {
    var id = React24.useId ? React24.useId() : "kms-wl";
    return /* @__PURE__ */ h("section", { className: "kms-wslist", "aria-labelledby": id }, /* @__PURE__ */ h("h2", { id, className: "kms-wslist__title" }, props.title || "\u0412\u0430\u0448\u0438 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430"), (props.items || []).length ? /* @__PURE__ */ h("ul", null, (props.items || []).map(function(w, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("a", { href: w.href || "#", className: "kms-wslist__item" }, /* @__PURE__ */ h("span", { className: "kms-wslist__tile", "aria-hidden": "true" }, (w.name || "?").charAt(0)), /* @__PURE__ */ h("span", { className: "kms-wslist__text" }, /* @__PURE__ */ h("span", { className: "kms-wslist__name" }, w.name), w.meta ? /* @__PURE__ */ h("span", { className: "kms-wslist__meta" }, w.meta) : null), /* @__PURE__ */ h(Icon, { name: "chevronRight", size: 16, strokeWidth: 1.8 })));
    })) : /* @__PURE__ */ h("p", { className: "kms-note" }, props.emptyText || "\u0414\u0440\u0443\u0433\u0438\u0445 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432 \u0443 \u0432\u0430\u0441 \u043D\u0435\u0442."), props.create === false ? null : /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: "plus" }, props.createLabel || "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E"));
  }

  // packages/ui/src/FileState/index.tsx
  var FILE_STATES = {
    done: { icon: "check", tone: "success", text: "\u0422\u0435\u043A\u0441\u0442 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D" },
    textLayer: { icon: "text", tone: "neutral", text: "\u0415\u0441\u0442\u044C \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0439 \u0441\u043B\u043E\u0439" },
    progress: { icon: "refresh", tone: "info", text: "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0451\u0442\u0441\u044F" },
    queued: { icon: "clock", tone: "neutral", text: "\u0412 \u043E\u0447\u0435\u0440\u0435\u0434\u0438" },
    error: { icon: "warning", tone: "danger", text: "\u041D\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u043D\u043E" },
    none: { icon: null, tone: "muted", text: "\u0411\u0435\u0437 \u0442\u0435\u043A\u0441\u0442\u0430" },
    transcribed: { icon: "check", tone: "success", text: "\u0422\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442 \u0433\u043E\u0442\u043E\u0432" },
    transcribing: { icon: "refresh", tone: "info", text: "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0451\u0442\u0441\u044F" },
    waiting: { icon: "clock", tone: "neutral", text: "\u0416\u0434\u0451\u0442 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A" },
    notStarted: { icon: "audio", tone: "neutral", text: "\u041D\u0435 \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u0430\u043D\u0430" },
    audioError: { icon: "warning", tone: "danger", text: "\u041E\u0448\u0438\u0431\u043A\u0430 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F" }
  };
  function FileState(props) {
    var s = FILE_STATES[props.state] || FILE_STATES.none;
    var text = props.text || s.text;
    if (props.progress !== void 0 && (props.state === "progress" || props.state === "transcribing"))
      text += " \xB7 " + props.progress + "%";
    if (s.tone === "muted") return /* @__PURE__ */ h("span", { className: "kms-table__muted" }, text);
    return /* @__PURE__ */ h("span", { className: cx("kms-filestate", "kms-select", "kms-select--" + s.tone) }, s.icon ? /* @__PURE__ */ h(Icon, { name: s.icon, size: 13, strokeWidth: 2 }) : null, text);
  }

  // packages/ui/src/FileAccess/index.tsx
  function FileAccess(props) {
    var restricted = !!props.restricted;
    return /* @__PURE__ */ h("span", { className: cx("kms-fileaccess", restricted && "kms-fileaccess--restricted") }, /* @__PURE__ */ h(Icon, { name: restricted ? "lock" : "users", size: 14, strokeWidth: 1.8 }), props.label);
  }

  // packages/ui/src/FileTable/index.tsx
  function PhoneFileList(props) {
    var rows = props.rows || [];
    return /* @__PURE__ */ h("div", { className: "kms-files kms-files--phone" }, /* @__PURE__ */ h("ul", { className: "kms-filelist", "aria-label": props.caption || "\u0424\u0430\u0439\u043B\u044B" }, rows.map(function(r, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h(
        "a",
        {
          href: r.href || "#",
          className: "kms-filelist__name",
          "aria-current": r.selected ? "true" : void 0
        },
        /* @__PURE__ */ h(Icon, { name: r.icon || "pdf", size: 20, strokeWidth: 1.5, color: "var(--navy)" }),
        /* @__PURE__ */ h("span", { className: "kms-files__label" }, r.name, r.kind ? /* @__PURE__ */ h("span", { className: "kms-files__kind" }, r.kind) : null),
        /* @__PURE__ */ h(Icon, { name: "chevronRight", size: 18, strokeWidth: 1.5 }),
        r.state || r.access ? /* @__PURE__ */ h("span", { className: "kms-filelist__meta" }, r.state ? h(FileState, r.state) : null, r.access ? h(FileAccess, r.access) : null) : null
      ));
    })), props.footer === false ? null : /* @__PURE__ */ h("p", { className: "kms-filelist__count" }, props.footer || "\u0424\u0430\u0439\u043B\u043E\u0432 " + (props.count !== void 0 ? props.count : rows.length)));
  }
  function FileTable(props) {
    if (props.layout === "phone") return h(PhoneFileList, props);
    var rows = props.rows || [];
    var compact = !!props.compact;
    return /* @__PURE__ */ h("div", { className: "kms-tablewrap kms-files" }, /* @__PURE__ */ h(
      "table",
      {
        className: cx("kms-table", "kms-files__table", compact && "kms-files__table--compact")
      },
      /* @__PURE__ */ h("caption", { className: "kms-vh" }, props.caption || "\u0424\u0430\u0439\u043B\u044B"),
      /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, (compact ? ["\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435", "\u0422\u0435\u043A\u0441\u0442", "\u0414\u043E\u0441\u0442\u0443\u043F", "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"] : ["\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435", "\u0422\u0435\u043A\u0441\u0442", "\u0414\u043E\u0441\u0442\u0443\u043F", "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B", "\u0420\u0430\u0437\u043C\u0435\u0440", "\u0418\u0437\u043C\u0435\u043D\u0451\u043D"]).map(function(c, i) {
        return /* @__PURE__ */ h("th", { key: i, scope: "col", className: i >= 4 ? "kms-files__num" : void 0 }, c);
      }))),
      /* @__PURE__ */ h("tbody", null, rows.map(function(r, i) {
        var links = r.links || [];
        return /* @__PURE__ */ h("tr", { key: i, className: cx(r.selected && "kms-files__row--selected") }, /* @__PURE__ */ h("td", null, /* @__PURE__ */ h(
          "a",
          {
            href: r.href || "#",
            className: "kms-table__title kms-files__name",
            "aria-current": r.selected ? "true" : void 0
          },
          /* @__PURE__ */ h(
            Icon,
            {
              name: r.icon || "pdf",
              size: 18,
              color: "var(--navy)",
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ h("span", { className: "kms-files__label" }, r.name, r.kind ? /* @__PURE__ */ h("span", { className: "kms-files__kind" }, r.kind) : null)
        )), /* @__PURE__ */ h("td", null, r.state ? h(FileState, r.state) : /* @__PURE__ */ h("span", { className: "kms-table__muted" }, "\u2014")), /* @__PURE__ */ h("td", null, r.access ? h(FileAccess, r.access) : null), /* @__PURE__ */ h("td", null, links.length ? /* @__PURE__ */ h("span", { className: "kms-files__links" }, /* @__PURE__ */ h(RelationChip, { href: links[0].href }, links[0].text), links.length > 1 ? /* @__PURE__ */ h(
          "span",
          {
            className: "kms-table__muted",
            title: links.slice(1).map(function(link) {
              return link.text;
            }).join(", ")
          },
          "+" + (links.length - 1)
        ) : null) : /* @__PURE__ */ h("span", { className: "kms-table__muted" }, "\u2014")), compact ? null : /* @__PURE__ */ h("td", { className: "kms-files__num" }, r.size || "\u2014"), compact ? null : /* @__PURE__ */ h("td", { className: "kms-files__num kms-table__muted" }, r.updated || "\u2014"));
      })),
      props.footer === false ? null : /* @__PURE__ */ h("tfoot", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("td", { colSpan: compact ? 4 : 6, className: "kms-table__count" }, props.footer || "\u0424\u0430\u0439\u043B\u043E\u0432 " + (props.count !== void 0 ? props.count : rows.length))))
    ));
  }

  // packages/ui/src/FilePeek/index.tsx
  var React25 = __toESM(require_react(), 1);
  function PeekSection(props) {
    var id = React25.useId ? React25.useId() : "kms-ps";
    return /* @__PURE__ */ h("section", { className: "kms-peek__section", "aria-labelledby": id }, /* @__PURE__ */ h("h3", { id, className: "kms-peek__heading" }, props.title), props.children);
  }
  function FilePeek(props) {
    var id = React25.useId ? React25.useId() : "kms-fp";
    var editorState = React25.useState(!!props.accessOpen);
    var links = props.links || [];
    var phone = props.layout === "phone";
    return h(
      phone ? "section" : "aside",
      {
        className: cx("kms-peek", phone && "kms-peek--phone"),
        "aria-labelledby": id,
        style: props.style
      },
      /* @__PURE__ */ h("div", { className: "kms-peek__head" }, /* @__PURE__ */ h(Icon, { name: props.icon || "pdf", size: 24, strokeWidth: 1.5, color: "var(--navy)" }), /* @__PURE__ */ h("div", { className: "kms-peek__titles" }, h(phone ? "h1" : "h2", { id, ref: props.headingRef, tabIndex: props.headingRef ? -1 : void 0, className: "kms-peek__title" }, props.name), props.meta ? /* @__PURE__ */ h("p", { className: "kms-peek__meta" }, renderSubtitle(props.meta)) : null), phone ? null : /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u043F\u0430\u043D\u0435\u043B\u044C \u0444\u0430\u0439\u043B\u0430",
          onClick: props.onClose
        }
      )),
      /* @__PURE__ */ h("div", { className: "kms-peek__actions" }, props.canOpen === false ? null : /* @__PURE__ */ h(Button, { size: "sm", href: props.href || "#" }, props.openLabel || "\u041E\u0442\u043A\u0440\u044B\u0442\u044C"), !props.onClose || props.onDownload ? /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: "download", onClick: props.onDownload }, "\u0421\u043A\u0430\u0447\u0430\u0442\u044C") : null, phone && props.canEdit === false || props.onClose && !props.menuHref && !props.onMenu ? null : /* @__PURE__ */ h(
        Button,
        {
          href: props.menuHref,
          onClick: props.onMenu,
          variant: "ghost",
          icon: "dots",
          iconOnly: true,
          hasPopup: "menu",
          expanded: props.onMenu ? !!props.menuOpen : void 0,
          ariaLabel: "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0444\u0430\u0439\u043B\u043E\u043C"
        }
      ), props.menuContent || null),
      props.text ? /* @__PURE__ */ h(PeekSection, { title: props.text.title || "\u0422\u0435\u043A\u0441\u0442 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430" }, /* @__PURE__ */ h(
        "div",
        {
          className: "kms-peek__state",
          role: props.text.state === "error" || props.text.state === "progress" ? "status" : void 0
        },
        /* @__PURE__ */ h(
          FileState,
          {
            state: props.text.state,
            progress: props.text.progress,
            text: props.text.label
          }
        ),
        props.text.description ? /* @__PURE__ */ h("p", { className: "kms-peek__desc" }, renderParts(props.text.description)) : null,
        props.text.progress !== void 0 ? /* @__PURE__ */ h("span", { className: "kms-attach__bar", "aria-hidden": "true" }, /* @__PURE__ */ h("span", { style: { width: props.text.progress + "%" } })) : null,
        props.text.actions || props.text.buttons ? /* @__PURE__ */ h("div", { className: "kms-actions" }, props.text.actions, (props.text.buttons || []).map(function(b, i) {
          return /* @__PURE__ */ h(
            Button,
            {
              key: i,
              href: b.href,
              variant: b.variant || "secondary",
              size: "sm",
              icon: b.icon
            },
            b.label
          );
        })) : null
      )) : null,
      /* @__PURE__ */ h(PeekSection, { title: "\u0421\u0432\u044F\u0437\u0430\u043D\u043D\u044B\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B" }, links.length ? /* @__PURE__ */ h("ul", { className: "kms-peek__links" }, links.map(function(l, i) {
        return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("a", { href: l.href || "#", className: "kms-pagelink" }, /* @__PURE__ */ h(Icon, { name: l.icon || "page", size: 15, strokeWidth: 1.6 }), l.text), l.context ? /* @__PURE__ */ h("span", { className: "kms-backlinks__ctx" }, " \u2014 ", l.context) : null);
      })) : /* @__PURE__ */ h("p", { className: "kms-note" }, props.linksEmpty || "\u0424\u0430\u0439\u043B \u043F\u043E\u043A\u0430 \u043D\u0435 \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D \u043D\u0438 \u043A \u043E\u0434\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435."), props.canEdit === false ? null : /* @__PURE__ */ h(Button, { href: props.linkHref, onClick: props.onLink, variant: "text", icon: "link" }, "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435"), props.linkContent),
      props.access ? /* @__PURE__ */ h(PeekSection, { title: "\u0414\u043E\u0441\u0442\u0443\u043F" }, !phone && props.accessEditor && props.canEdit !== false ? /* @__PURE__ */ h(Fragment2, null, !editorState[0] ? /* @__PURE__ */ h("p", { className: "kms-peek__access" }, h(FileAccess, props.access)) : null, !editorState[0] && props.access.description ? /* @__PURE__ */ h("p", { className: "kms-peek__desc" }, props.access.description) : null, /* @__PURE__ */ h(
        Button,
        {
          variant: "text",
          size: "sm",
          icon: "users",
          expanded: editorState[0],
          controls: id + "-access",
          onClick: function() {
            editorState[1](!editorState[0]);
          }
        },
        editorState[0] ? "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u0430" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F"
      ), /* @__PURE__ */ h("div", { id: id + "-access", className: "kms-peek__access-editor", hidden: !editorState[0] }, editorState[0] ? h(AccessPanel, Object.assign({}, props.accessEditor, { layout: "inline" })) : null)) : /* @__PURE__ */ h(Fragment2, null, props.accessOpen && props.accessContent ? null : /* @__PURE__ */ h("p", { className: "kms-peek__access" }, h(FileAccess, props.access)), props.access.description && !(props.accessOpen && props.accessContent) ? /* @__PURE__ */ h("p", { className: "kms-peek__desc" }, props.access.description) : null, props.canEdit === false || props.canChangeAccess === false ? null : /* @__PURE__ */ h(
        Button,
        {
          variant: phone ? "secondary" : props.onAccess ? "text" : "secondary",
          size: "sm",
          href: props.accessHref,
          onClick: props.onAccess,
          icon: "users",
          hasPopup: phone ? "dialog" : void 0,
          expanded: props.accessHref || props.onAccess ? !!props.accessOpen : void 0,
          controls: props.onAccess ? id + "-access" : void 0
        },
        props.onAccess && props.accessOpen ? "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C \u043D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u0430" : "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F"
      )), props.accessContent ? /* @__PURE__ */ h("div", { id: id + "-access", className: "kms-peek__access-editor" }, props.accessContent) : null) : null,
      props.children || null
    );
  }

  // packages/ui/src/Dropzone/index.tsx
  function Dropzone(props) {
    return /* @__PURE__ */ h("div", { className: cx("kms-dropzone", props.active && "kms-dropzone--active"), style: props.style }, /* @__PURE__ */ h(Icon, { name: "upload", size: 28, strokeWidth: 1.5 }), /* @__PURE__ */ h("p", { className: "kms-dropzone__title" }, props.title || "\u041E\u0442\u043F\u0443\u0441\u0442\u0438\u0442\u0435, \u0447\u0442\u043E\u0431\u044B \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C"), props.hint ? /* @__PURE__ */ h("p", { className: "kms-dropzone__hint" }, props.hint) : null);
  }

  // packages/ui/src/UploadQueue/index.tsx
  var React26 = __toESM(require_react(), 1);
  function UploadQueue(props) {
    var id = React26.useId ? React26.useId() : "kms-uq";
    var items = props.items || [];
    var n = { done: 0, uploading: 0, error: 0 };
    items.forEach(function(it) {
      n[it.state] = (n[it.state] || 0) + 1;
    });
    var parts = [];
    if (n.done) parts.push(n.done + " " + plural(n.done, "\u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D", "\u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E", "\u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E"));
    if (n.uploading)
      parts.push(
        n.uploading + " " + plural(n.uploading, "\u0437\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F", "\u0437\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u0442\u0441\u044F", "\u0437\u0430\u0433\u0440\u0443\u0436\u0430\u044E\u0442\u0441\u044F")
      );
    if (n.error) parts.push(n.error + " \u0441 \u043E\u0448\u0438\u0431\u043A\u043E\u0439");
    var summary = parts.join(", ");
    return /* @__PURE__ */ h("section", { className: "kms-uploads", "aria-labelledby": id, style: props.style }, /* @__PURE__ */ h("div", { className: "kms-uploads__head" }, /* @__PURE__ */ h("h2", { id, className: "kms-uploads__title" }, props.title || "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0438", summary ? /* @__PURE__ */ h("span", { className: "kms-uploads__summary", role: "status" }, summary) : null), /* @__PURE__ */ h(
      Button,
      {
        variant: "ghost",
        icon: "close",
        iconOnly: true,
        ariaLabel: "\u0421\u043A\u0440\u044B\u0442\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438",
        href: props.closeHref,
        onClick: props.onClose
      }
    )), /* @__PURE__ */ h("ul", { className: "kms-uploads__list" }, items.map(function(it, i) {
      var err = it.state === "error", up = it.state === "uploading";
      return /* @__PURE__ */ h("li", { key: i, className: cx("kms-uploads__row", err && "kms-uploads__row--error") }, /* @__PURE__ */ h(
        Icon,
        {
          name: err ? "warning" : it.state === "done" ? "check" : it.icon || "pdf",
          size: 18,
          strokeWidth: 1.6,
          className: "kms-uploads__icon"
        }
      ), /* @__PURE__ */ h("span", { className: "kms-uploads__text" }, /* @__PURE__ */ h("span", { className: "kms-uploads__name" }, it.name), /* @__PURE__ */ h("span", { className: "kms-uploads__meta" }, up ? "\u0417\u0430\u0433\u0440\u0443\u0436\u0430\u0435\u0442\u0441\u044F\u2026 " + (it.progress || 0) + "%" : err ? it.error : it.meta || "\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D"), up ? /* @__PURE__ */ h("span", { className: "kms-attach__bar", "aria-hidden": "true" }, /* @__PURE__ */ h("span", { style: { width: (it.progress || 0) + "%" } })) : null), err ? /* @__PURE__ */ h(
        Button,
        {
          variant: "text",
          onClick: props.onItemAction ? () => props.onItemAction?.(i) : void 0,
          ariaLabel: (it.actionLabel || "\u0423\u0431\u0440\u0430\u0442\u044C") + " \xAB" + it.name + "\xBB"
        },
        it.actionLabel || "\u0423\u0431\u0440\u0430\u0442\u044C"
      ) : null);
    })));
  }

  // packages/ui/src/Dialog/index.tsx
  var React27 = __toESM(require_react(), 1);
  function Dialog(props) {
    var id = React27.useId ? React27.useId() : "kms-dl";
    if (props.open === false) return null;
    var box = /* @__PURE__ */ h(
      "div",
      {
        role: "dialog",
        onKeyDown: props.onOpenChange ? (event) => {
          if (event.key === "Escape" && !event.defaultPrevented) {
            event.stopPropagation();
            props.onOpenChange?.(false);
          }
        } : void 0,
        "aria-modal": props.modal === false ? void 0 : "true",
        "aria-labelledby": id + "-t",
        className: cx("kms-dialog", "kms-dialog--wide"),
        style: Object.assign(
          { width: props.width ? "min(100%, " + props.width + "px)" : void 0 },
          props.style
        )
      },
      /* @__PURE__ */ h("div", { className: "kms-dialog__head" }, /* @__PURE__ */ h("h2", { id: id + "-t", className: "kms-dialog__title" }, props.title), props.closable === false ? null : /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C",
          onClick: props.onOpenChange ? () => props.onOpenChange?.(false) : void 0
        }
      )),
      props.description ? /* @__PURE__ */ h("p", { className: "kms-dialog__desc" }, renderParts(props.description)) : null,
      props.children,
      props.actions ? /* @__PURE__ */ h("div", { className: "kms-dialog__actions" }, props.actions) : null
    );
    if (props.scrim === false) return box;
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-scrim", props.placement === "top" && "kms-scrim--top"),
        style: props.contained ? { position: "absolute" } : void 0
      },
      box
    );
  }

  // packages/ui/src/DeviceStatus/index.tsx
  var STATUS_DOTS = {
    online: "kms-dot--online",
    offline: "kms-dot--offline",
    busy: "kms-dot--busy"
  };
  function DeviceStatus(props) {
    return /* @__PURE__ */ h("span", { className: "kms-devstatus" }, /* @__PURE__ */ h(
      "span",
      {
        className: cx("kms-dot", STATUS_DOTS[props.status] || "kms-dot--offline"),
        "aria-hidden": "true"
      }
    ), props.children);
  }

  // packages/ui/src/ModeChoice/index.tsx
  var React28 = __toESM(require_react(), 1);
  function ModeChoice(props) {
    var id = React28.useId ? React28.useId() : "kms-mc";
    var value = props.value;
    return /* @__PURE__ */ h("fieldset", { className: "kms-modes" }, /* @__PURE__ */ h("legend", { className: "kms-modes__legend" }, props.legend || "\u0413\u0434\u0435 \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0442\u044C"), (props.options || []).map(function(o) {
      var on = o.value === value;
      var inputId = id + "-" + o.value;
      var action = o.action || (o.actionLabel ? /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: o.actionIcon }, o.actionLabel) : null);
      return /* @__PURE__ */ h(
        "div",
        {
          key: o.value,
          className: cx("kms-mode", on && "kms-mode--on", o.disabled && "kms-mode--off")
        },
        /* @__PURE__ */ h(
          "input",
          {
            type: "radio",
            id: inputId,
            name: id,
            value: o.value,
            checked: props.onChange ? on : void 0,
            defaultChecked: props.onChange ? void 0 : on,
            onChange: props.onChange ? () => props.onChange?.(o.value) : void 0,
            disabled: o.disabled,
            "aria-describedby": inputId + "-d"
          }
        ),
        /* @__PURE__ */ h(
          Icon,
          {
            name: o.icon || "monitor",
            size: 22,
            strokeWidth: 1.5,
            className: "kms-mode__icon"
          }
        ),
        /* @__PURE__ */ h("span", { className: "kms-mode__text" }, /* @__PURE__ */ h("label", { htmlFor: inputId, className: "kms-mode__title" }, o.title), /* @__PURE__ */ h("span", { id: inputId + "-d", className: "kms-mode__about" }, o.description ? /* @__PURE__ */ h("span", { className: "kms-mode__desc" }, o.description) : null, o.status ? /* @__PURE__ */ h(DeviceStatus, { status: o.status.status }, o.status.text) : null, o.reason ? /* @__PURE__ */ h("span", { className: "kms-mode__reason" }, renderParts(o.reason)) : null)),
        action ? /* @__PURE__ */ h("span", { className: "kms-mode__action" }, action) : null
      );
    }));
  }

  // packages/ui/src/PairingCode/index.tsx
  function PairingCode(props) {
    var state = props.state || "waiting";
    var steps = props.steps || [
      [
        "\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u0438 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u0438\u0442\u0435 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F: ",
        { link: "\u0434\u043B\u044F Windows", href: "#" },
        " \xB7 ",
        { link: "\u0434\u043B\u044F macOS", href: "#" },
        "."
      ],
      "\u0417\u0430\u043F\u0443\u0441\u0442\u0438\u0442\u0435 \u0435\u0433\u043E \u0438 \u0432\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043E\u0434 \u043D\u0438\u0436\u0435.",
      "\u0413\u043E\u0442\u043E\u0432\u043E: \u0434\u0430\u043B\u044C\u0448\u0435 KMS \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0437\u0430\u043F\u0438\u0441\u0438 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A\u0443 \u0431\u0435\u0437 \u043A\u043E\u0434\u0430."
    ];
    if (state === "paired") {
      return /* @__PURE__ */ h("div", { className: "kms-pairing kms-pairing--paired", role: "status" }, /* @__PURE__ */ h(Icon, { name: "check", size: 22, strokeWidth: 2, className: "kms-pairing__ok" }), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("p", { className: "kms-pairing__title" }, "\u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D: ", props.device), /* @__PURE__ */ h("p", { className: "kms-peek__desc" }, props.pairedNote || "\u0422\u0435\u043F\u0435\u0440\u044C KMS \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u0435\u043C\u0443 \u0437\u0430\u043F\u0438\u0441\u0438 \u0441\u0430\u043C. \u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u0432 \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0430\u0445 KMS \u203A \u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A.")));
    }
    var expired = state === "expired";
    return /* @__PURE__ */ h("div", { className: "kms-pairing" }, /* @__PURE__ */ h("ol", { className: "kms-pairing__steps" }, steps.map(function(s, i) {
      return /* @__PURE__ */ h("li", { key: i }, renderParts(s));
    })), /* @__PURE__ */ h("div", { className: cx("kms-pairing__codebox", expired && "kms-pairing__codebox--expired") }, /* @__PURE__ */ h("span", { className: "kms-pairing__label" }, "\u041A\u043E\u0434 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F"), /* @__PURE__ */ h("span", { className: "kms-pairing__code", "aria-hidden": "true" }, props.code), /* @__PURE__ */ h("span", { className: "kms-vh" }, expired ? "\u041A\u043E\u0434 \u0438\u0441\u0442\u0451\u043A" : String(props.code || "").split("").join(" ")), expired ? null : /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: "copy", onClick: props.onCopy }, props.copied ? "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E" : "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C")), /* @__PURE__ */ h(
      "p",
      {
        className: cx("kms-pairing__expiry", expired && "kms-pairing__expiry--expired"),
        role: "status"
      },
      /* @__PURE__ */ h(Icon, { name: expired ? "warning" : "clock", size: 15, strokeWidth: 1.8 }),
      expired ? "\u041A\u043E\u0434 \u0438\u0441\u0442\u0451\u043A. \u041F\u043E\u043B\u0443\u0447\u0438\u0442\u0435 \u043D\u043E\u0432\u044B\u0439: \u0441\u0442\u0430\u0440\u044B\u0439 \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u043F\u043E\u0434\u043E\u0439\u0434\u0451\u0442." : props.expiry || "\u041E\u0434\u043D\u043E\u0440\u0430\u0437\u043E\u0432\u044B\u0439, \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 15 \u043C\u0438\u043D\u0443\u0442"
    ), /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(
      Button,
      {
        variant: expired ? "primary" : "text",
        icon: "refresh",
        onClick: props.onRenew,
        ref: props.renewRef,
        size: expired ? "sm" : void 0
      },
      "\u041D\u043E\u0432\u044B\u0439 \u043A\u043E\u0434"
    ), expired ? null : /* @__PURE__ */ h("span", { className: "kms-note", role: "status" }, /* @__PURE__ */ h(Icon, { name: "refresh", size: 15, strokeWidth: 1.8 }), props.waitingText || "\u0416\u0434\u0451\u043C, \u043A\u043E\u0433\u0434\u0430 \u0432\u044B \u0432\u0432\u0435\u0434\u0451\u0442\u0435 \u043A\u043E\u0434 \u0432 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A\u0435\u2026")));
  }

  // packages/ui/src/HelperWindow/index.tsx
  var React29 = __toESM(require_react(), 1);
  function HelperWindow(props) {
    var id = React29.useId ? React29.useId() : "kms-hw";
    return /* @__PURE__ */ h("section", { className: "kms-hwin", "aria-labelledby": id, style: props.style }, /* @__PURE__ */ h("div", { className: "kms-hwin__bar" }, /* @__PURE__ */ h("span", { className: "kms-auth__mark kms-hwin__mark", "aria-hidden": "true" }, "K"), /* @__PURE__ */ h("span", { id, className: "kms-hwin__title" }, props.title || "KMS \xB7 \u041F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \u0440\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u044F"), /* @__PURE__ */ h("span", { className: "kms-hwin__controls", "aria-hidden": "true" }, /* @__PURE__ */ h("span", null), /* @__PURE__ */ h("span", null))), /* @__PURE__ */ h("div", { className: "kms-hwin__body" }, props.children));
  }

  // packages/ui/src/CodeField/index.tsx
  var React30 = __toESM(require_react(), 1);
  function CodeField(props) {
    var id = React30.useId ? React30.useId() : "kms-cf";
    var err = !!props.error;
    return /* @__PURE__ */ h(
      "form",
      {
        className: "kms-codefield",
        onSubmit: function(e) {
          e.preventDefault();
        }
      },
      /* @__PURE__ */ h("label", { htmlFor: id, className: "kms-codefield__label" }, props.label || "\u041A\u043E\u0434 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F \u0438\u0437 KMS"),
      /* @__PURE__ */ h("div", { className: "kms-codefield__row" }, /* @__PURE__ */ h(
        "input",
        {
          id,
          className: cx("kms-codefield__input", err && "kms-codefield__input--error"),
          defaultValue: props.value,
          placeholder: props.placeholder || "6 \u0431\u0443\u043A\u0432 \u0438 \u0446\u0438\u0444\u0440 \u0438\u0437 KMS",
          autoComplete: "off",
          spellCheck: false,
          "aria-invalid": err ? "true" : void 0,
          "aria-describedby": id + "-m"
        }
      ), /* @__PURE__ */ h(Button, { type: "submit" }, props.submitLabel || "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C")),
      /* @__PURE__ */ h(
        "p",
        {
          id: id + "-m",
          className: cx("kms-codefield__msg", err && "kms-codefield__msg--error"),
          role: err ? "alert" : void 0
        },
        err ? /* @__PURE__ */ h(Icon, { name: "warning", size: 15, strokeWidth: 1.8 }) : null,
        renderParts(
          props.error || props.hint || "\u041A\u043E\u0434 \u043F\u043E\u043A\u0430\u0437\u0430\u043D \u0432 KMS: \u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438 KMS \u203A \u041B\u043E\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A."
        )
      )
    );
  }

  // packages/ui/src/DeviceList/index.tsx
  function DeviceList(props) {
    var items = props.items || [];
    return /* @__PURE__ */ h("ul", { className: "kms-devices", "aria-label": props.label || "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0451\u043D\u043D\u044B\u0435 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A\u0438" }, items.map(function(d, i) {
      return /* @__PURE__ */ h("li", { key: i, className: "kms-devices__row" }, /* @__PURE__ */ h(Icon, { name: "monitor", size: 22, strokeWidth: 1.5, color: "var(--navy)" }), /* @__PURE__ */ h("span", { className: "kms-devices__text" }, /* @__PURE__ */ h("span", { className: "kms-devices__name" }, d.name, d.current ? /* @__PURE__ */ h("span", { className: "kms-devices__current" }, " \xB7 \u044D\u0442\u043E\u0442 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440") : null), /* @__PURE__ */ h("span", { className: "kms-devices__meta" }, /* @__PURE__ */ h(DeviceStatus, { status: d.status }, d.statusText), d.meta ? " \xB7 " + d.meta : null)), /* @__PURE__ */ h(
        Button,
        {
          variant: "secondary",
          size: "sm",
          icon: "unlink",
          ariaLabel: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A \xAB" + d.name + "\xBB",
          onClick: d.onDisconnect
        },
        "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C"
      ));
    }));
  }

  // packages/ui/src/JobProgress/index.tsx
  var JOB_STEPS = {
    local: ["\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A\u0443", "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u0435 \u0440\u0435\u0447\u0438", "\u0422\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442 \u0432 KMS"],
    server: ["\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440", "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u0435 \u0440\u0435\u0447\u0438", "\u0422\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442 \u0432 KMS"]
  };
  function JobProgress(props) {
    var route = props.route || "server";
    var steps = JOB_STEPS[route];
    var stage = props.stage || "queued";
    var current = {
      queued: 0,
      waiting: 0,
      uploading: 0,
      recognizing: 1,
      transferring: 2,
      done: 3,
      error: props.failedStep !== void 0 ? props.failedStep : 1
    }[stage];
    var err = stage === "error";
    return /* @__PURE__ */ h(
      "section",
      {
        className: cx("kms-job", err && "kms-job--error", stage === "done" && "kms-job--done"),
        "aria-label": "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0438"
      },
      /* @__PURE__ */ h("div", { className: "kms-job__head" }, /* @__PURE__ */ h(
        Icon,
        {
          name: route === "local" ? "monitor" : "server",
          size: 20,
          strokeWidth: 1.5,
          color: "var(--navy)"
        }
      ), /* @__PURE__ */ h("span", { className: "kms-job__where" }, route === "local" ? "\u041D\u0430 \u044D\u0442\u043E\u043C \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435 \xB7 " + (props.device || "\u043F\u043E\u043C\u043E\u0449\u043D\u0438\u043A") : "\u041D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 KMS"), props.started ? /* @__PURE__ */ h("span", { className: "kms-job__time" }, props.started) : null),
      /* @__PURE__ */ h("ol", { className: "kms-job__steps" }, steps.map(function(s, i) {
        var st = i < current ? "done" : i === current && stage !== "done" ? err ? "error" : "current" : "todo";
        return /* @__PURE__ */ h(
          "li",
          {
            key: i,
            className: "kms-job__step kms-job__step--" + st,
            "aria-current": st === "current" ? "step" : void 0
          },
          /* @__PURE__ */ h("span", { className: "kms-job__mark", "aria-hidden": "true" }, st === "done" ? /* @__PURE__ */ h(Icon, { name: "check", size: 13, strokeWidth: 2.4 }) : st === "error" ? /* @__PURE__ */ h(Icon, { name: "close", size: 13, strokeWidth: 2.4 }) : null),
          /* @__PURE__ */ h("span", null, s, /* @__PURE__ */ h("span", { className: "kms-vh" }, st === "done" ? " \u2014 \u0433\u043E\u0442\u043E\u0432\u043E" : st === "current" ? " \u2014 \u0441\u0435\u0439\u0447\u0430\u0441" : st === "error" ? " \u2014 \u043E\u0448\u0438\u0431\u043A\u0430" : ""))
        );
      })),
      props.progress !== void 0 && !err && stage !== "done" ? /* @__PURE__ */ h(
        "span",
        {
          className: "kms-job__bar",
          role: "progressbar",
          "aria-valuenow": props.progress,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-label": steps[current]
        },
        /* @__PURE__ */ h("span", { style: { width: props.progress + "%" } })
      ) : null,
      /* @__PURE__ */ h("div", { className: "kms-job__status", role: err ? "alert" : "status" }, /* @__PURE__ */ h("p", { className: "kms-job__title" }, props.title), props.description ? /* @__PURE__ */ h("p", { className: "kms-job__desc" }, renderParts(props.description)) : null),
      props.children ? /* @__PURE__ */ h("div", { className: "kms-actions" }, props.children) : null
    );
  }

  // packages/ui/src/PagePicker/index.tsx
  var React31 = __toESM(require_react(), 1);
  function PagePicker(props) {
    var id = React31.useId ? React31.useId() : "kms-pp";
    var items = props.items || [];
    var phone = props.layout === "phone";
    var focused = props.focused === void 0 ? phone ? -1 : 0 : props.focused;
    return /* @__PURE__ */ h("div", { className: cx("kms-menu kms-picker", phone && "kms-menu--sheet"), style: props.style }, /* @__PURE__ */ h("label", { htmlFor: id, className: "kms-picker__label" }, props.label || "\u041F\u0440\u0438\u0432\u044F\u0437\u0430\u0442\u044C \u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435"), /* @__PURE__ */ h(
      "input",
      {
        id,
        className: "kms-access__input",
        role: "combobox",
        "aria-expanded": "true",
        "aria-controls": items.length ? id + "-l" : void 0,
        "aria-activedescendant": items[focused] ? id + "-o" + focused : void 0,
        ref: props.inputRef,
        value: props.onQueryChange ? props.query : void 0,
        defaultValue: props.onQueryChange ? void 0 : props.query,
        onChange: props.onQueryChange ? (event) => props.onQueryChange?.(event.target.value) : void 0,
        onKeyDown: props.onSelect ? (event) => {
          if (event.key === "Enter" && items[focused] && !items[focused].disabled) {
            event.preventDefault();
            props.onSelect?.(focused);
          }
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const step = event.key === "ArrowDown" ? 1 : -1;
            props.onFocusOption?.(Math.max(0, Math.min(items.length - 1, focused + step)));
          }
        } : void 0,
        placeholder: props.placeholder || "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u044B"
      }
    ), items.length ? /* @__PURE__ */ h(
      "ul",
      {
        id: id + "-l",
        role: "listbox",
        "aria-label": props.resultsLabel || "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u044B",
        className: "kms-picker__list"
      },
      items.map(function(it, i) {
        var href = phone && !it.disabled ? it.href : void 0;
        var content = [
          /* @__PURE__ */ h(
            Icon,
            {
              key: "icon",
              name: it.icon || "page",
              size: 18,
              color: it.disabled ? "var(--ink-muted)" : "var(--navy)",
              strokeWidth: 1.5
            }
          ),
          /* @__PURE__ */ h("span", { key: "label" }, /* @__PURE__ */ h("span", { className: "kms-menuitem__title" }, it.title), it.path || it.note ? /* @__PURE__ */ h("span", { className: "kms-menuitem__hint" }, it.note || it.path) : null)
        ];
        var option = {
          id: id + "-o" + i,
          role: "option",
          "aria-selected": String(i === focused),
          "aria-disabled": it.disabled ? "true" : void 0,
          className: cx("kms-menuitem", it.disabled && "kms-picker__off"),
          "data-focused": i === focused ? "true" : void 0,
          onClick: props.onSelect && !it.disabled ? () => props.onSelect?.(i) : void 0
        };
        return href ? /* @__PURE__ */ h("li", { key: i, role: "presentation" }, h("a", Object.assign({ href }, option), content)) : h("li", Object.assign({ key: i }, option), content);
      })
    ) : /* @__PURE__ */ h("p", { className: "kms-note", style: { padding: "8px 4px" } }, props.emptyText || "\u041D\u0435\u0442 \u0441\u0442\u0440\u0430\u043D\u0438\u0446 \u0441 \u0442\u0430\u043A\u0438\u043C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\u043C."), props.note ? /* @__PURE__ */ h("p", { className: "kms-menu__foot" }, props.note) : null);
  }

  // packages/ui/src/AudienceChoice/index.tsx
  var React32 = __toESM(require_react(), 1);
  var AUDIENCES = [
    { value: "private", title: "\u0422\u043E\u043B\u044C\u043A\u043E \u043C\u043D\u0435", description: "\u0412\u0438\u0434\u0438\u0442\u0435 \u0432\u044B \u0438 \u0432\u043B\u0430\u0434\u0435\u043B\u0435\u0446 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430." },
    {
      value: "group",
      title: "\u0413\u0440\u0443\u043F\u043F\u0435",
      description: "\u0412\u0438\u0434\u044F\u0442 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438, \u0443 \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u0435\u0441\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0444\u0430\u0439\u043B\u0443."
    }
  ];
  function AudienceChoice(props) {
    var id = React32.useId ? React32.useId() : "kms-ac";
    var value = props.value || "private";
    return /* @__PURE__ */ h("fieldset", { className: "kms-audience" }, /* @__PURE__ */ h("legend", { className: "kms-field__label" }, props.legend || "\u041A\u043E\u043C\u0443 \u0432\u0438\u0434\u0435\u043D"), (props.options || AUDIENCES).map(function(o) {
      var inputId = id + "-" + o.value;
      return /* @__PURE__ */ h(
        "div",
        {
          key: o.value,
          className: cx("kms-audience__opt", o.value === value && "kms-audience__opt--on")
        },
        /* @__PURE__ */ h(
          "input",
          {
            type: "radio",
            id: inputId,
            name: id,
            value: o.value,
            defaultChecked: o.value === value,
            "aria-describedby": inputId + "-d"
          }
        ),
        /* @__PURE__ */ h("label", { htmlFor: inputId, className: "kms-audience__title" }, o.title),
        /* @__PURE__ */ h("span", { id: inputId + "-d", className: "kms-audience__desc" }, o.description)
      );
    }));
  }

  // packages/ui/src/Stepper/index.tsx
  function Stepper(props) {
    var current = props.current || 0;
    return /* @__PURE__ */ h("nav", { className: "kms-stepper", "aria-label": props.label || "\u0428\u0430\u0433\u0438" }, /* @__PURE__ */ h("ol", null, (props.steps || []).map(function(s, i) {
      var st = i < current ? "done" : i === current ? "current" : "todo";
      return /* @__PURE__ */ h(
        "li",
        {
          key: i,
          className: "kms-stepper__step kms-stepper__step--" + st,
          "aria-current": st === "current" ? "step" : void 0
        },
        /* @__PURE__ */ h("span", { className: "kms-stepper__mark", "aria-hidden": "true" }, st === "done" ? /* @__PURE__ */ h(Icon, { name: "check", size: 13, strokeWidth: 2.4 }) : String(i + 1)),
        /* @__PURE__ */ h("span", null, s, st === "done" ? /* @__PURE__ */ h("span", { className: "kms-vh" }, " \u2014 \u0433\u043E\u0442\u043E\u0432\u043E") : null)
      );
    })));
  }

  // packages/ui/src/FieldMapping/index.tsx
  function SkippedTable(props) {
    var items = props.items || [];
    if (!items.length) return null;
    return /* @__PURE__ */ h("section", { className: "kms-import__section" }, /* @__PURE__ */ h("h3", { className: "kms-import__title" }, props.title || "\u041D\u0435 \u0431\u0443\u0434\u0443\u0442 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u044B"), props.description ? /* @__PURE__ */ h("p", { className: "kms-import__desc" }, props.description) : null, /* @__PURE__ */ h("table", { className: "kms-import__table kms-import__table--skip" }, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", { scope: "col" }, "\u041E\u0431\u044A\u0435\u043A\u0442 \u0432 Notion"), /* @__PURE__ */ h("th", { scope: "col" }, "\u041F\u0440\u0438\u0447\u0438\u043D\u0430"))), /* @__PURE__ */ h("tbody", null, items.map(function(s, i) {
      return /* @__PURE__ */ h("tr", { key: i }, /* @__PURE__ */ h("td", null, s.item), /* @__PURE__ */ h("td", null, s.reason));
    }))));
  }
  function FieldMapping(props) {
    return /* @__PURE__ */ h("div", { className: "kms-import" }, (props.databases || []).map(function(db, d) {
      return /* @__PURE__ */ h("section", { key: d, className: "kms-import__section" }, /* @__PURE__ */ h("h3", { className: "kms-import__title" }, /* @__PURE__ */ h(Icon, { name: "database", size: 18 }), db.name, db.meta ? /* @__PURE__ */ h("span", { className: "kms-import__meta" }, db.meta) : null), /* @__PURE__ */ h("table", { className: "kms-import__table kms-import__table--map" }, /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", { scope: "col" }, "\u041F\u043E\u043B\u0435 \u0432 Notion"), /* @__PURE__ */ h("th", { scope: "col" }, "\u0422\u0438\u043F"), /* @__PURE__ */ h("th", { scope: "col" }, "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E \u0432 KMS"))), /* @__PURE__ */ h("tbody", null, (db.rows || []).map(function(r, i) {
        return /* @__PURE__ */ h("tr", { key: i }, /* @__PURE__ */ h("th", { scope: "row" }, r.field), /* @__PURE__ */ h("td", null, r.type), /* @__PURE__ */ h("td", null, r.options ? /* @__PURE__ */ h(
          Field,
          {
            kind: "select",
            label: "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E \u0434\u043B\u044F \xAB" + r.field + "\xBB",
            hideLabel: true,
            value: r.value,
            options: r.options,
            hint: r.hint,
            controlled: !!props.onChange,
            onChange: props.onChange ? function(event) {
              props.onChange(d, i, event.target.value);
            } : void 0
          }
        ) : /* @__PURE__ */ h("span", { className: "kms-import__fixed" }, r.value, r.hint ? /* @__PURE__ */ h("span", { className: "kms-import__meta" }, r.hint) : null)));
      }))));
    }), /* @__PURE__ */ h(
      SkippedTable,
      {
        items: props.skipped,
        title: props.skippedTitle,
        description: props.skippedDescription
      }
    ));
  }

  // packages/ui/src/ImportReport/index.tsx
  function ImportReport(props) {
    return /* @__PURE__ */ h("div", { className: "kms-import" }, /* @__PURE__ */ h("section", { className: "kms-import__section" }, /* @__PURE__ */ h("p", { className: "kms-import__done", role: "status" }, /* @__PURE__ */ h(Icon, { name: "check", size: 18, strokeWidth: 2 }), props.summary), /* @__PURE__ */ h("h3", { className: "kms-import__title" }, props.checksTitle || "\u0427\u0442\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C"), /* @__PURE__ */ h("ul", { className: "kms-import__checks" }, (props.checks || []).map(function(c, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("span", null, c.label, c.description ? /* @__PURE__ */ h("span", { className: "kms-import__meta" }, c.description) : null), /* @__PURE__ */ h("a", { href: c.href || "#", className: "kms-import__open" }, /* @__PURE__ */ h(Icon, { name: c.icon || "page", size: 15 }), c.link));
    }))), /* @__PURE__ */ h(SkippedTable, { items: props.skipped, title: props.skippedTitle || "\u041D\u0435 \u043F\u0435\u0440\u0435\u043D\u0435\u0441\u0435\u043D\u043E" }));
  }

  // packages/ui/src/TaskProgress/index.tsx
  function TaskProgress(props) {
    var ind = props.progress === void 0;
    return /* @__PURE__ */ h("section", { className: "kms-task", "aria-label": props.label || props.title }, /* @__PURE__ */ h("div", { className: "kms-task__status", role: "status" }, /* @__PURE__ */ h("p", { className: "kms-task__title" }, props.title), props.description ? /* @__PURE__ */ h("p", { className: "kms-task__desc" }, renderParts(props.description)) : null), /* @__PURE__ */ h(
      "span",
      {
        className: cx("kms-task__bar", ind && "kms-task__bar--indeterminate"),
        role: "progressbar",
        "aria-label": props.title,
        "aria-valuenow": ind ? void 0 : props.progress,
        "aria-valuemin": ind ? void 0 : 0,
        "aria-valuemax": ind ? void 0 : 100
      },
      /* @__PURE__ */ h("span", { style: ind ? void 0 : { width: props.progress + "%" } })
    ), props.children ? /* @__PURE__ */ h("div", { className: "kms-actions" }, props.children) : null);
  }

  // packages/ui/src/PdfViewer/index.tsx
  var React33 = __toESM(require_react(), 1);
  function pdfTocItems(items, depth) {
    return /* @__PURE__ */ h(
      "ul",
      {
        className: "kms-pdf__toc",
        role: depth === 1 ? "tree" : "group",
        "aria-label": depth === 1 ? "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435" : void 0
      },
      items.map(function(t, i) {
        var kids = t.children || [];
        var open = kids.length && !t.collapsed;
        return /* @__PURE__ */ h(
          "li",
          {
            key: i,
            role: "treeitem",
            "aria-level": depth,
            "aria-expanded": kids.length ? !!open : void 0,
            "aria-current": t.current ? "location" : void 0,
            className: cx(
              "kms-pdf__tocitem",
              "kms-pdf__tocitem--l" + depth,
              t.current && "kms-pdf__tocitem--current"
            )
          },
          /* @__PURE__ */ h("span", { className: "kms-pdf__tocrow" }, kids.length ? /* @__PURE__ */ h("span", { className: "kms-pdf__twisty", "aria-hidden": "true" }, /* @__PURE__ */ h(Icon, { name: open ? "chevronDown" : "chevronRight", size: 14, strokeWidth: 1.8 })) : /* @__PURE__ */ h("span", { className: "kms-pdf__twisty" }), /* @__PURE__ */ h("a", { href: t.href || "#", lang: t.lang, tabIndex: t.current ? 0 : -1 }, /* @__PURE__ */ h("span", { className: "kms-pdf__toctext" }, t.text), t.page ? /* @__PURE__ */ h("span", { className: "kms-pdf__tocpage" }, t.page) : null)),
          open ? pdfTocItems(kids, (depth || 0) + 1) : null
        );
      })
    );
  }
  function PhonePdfTocItem(props) {
    var item = props.item;
    var id = React33.useId();
    var kids = item.children || [];
    var state = React33.useState(!item.collapsed);
    var open = state[0];
    return /* @__PURE__ */ h(
      "li",
      {
        className: cx(
          "kms-pdf__tocitem",
          "kms-pdf__tocitem--l" + props.depth,
          item.current && "kms-pdf__tocitem--current"
        )
      },
      /* @__PURE__ */ h("div", { className: "kms-pdf__tocrow" }, kids.length ? /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: open ? "chevronDown" : "chevronRight",
          iconOnly: true,
          ariaLabel: (open ? "\u0421\u0432\u0435\u0440\u043D\u0443\u0442\u044C: " : "\u0420\u0430\u0437\u0432\u0435\u0440\u043D\u0443\u0442\u044C: ") + item.text,
          expanded: open,
          controls: id,
          onClick: function() {
            state[1](!open);
          }
        }
      ) : null, /* @__PURE__ */ h(
        "a",
        {
          href: item.href || "#",
          lang: item.lang,
          "aria-current": item.current ? "location" : void 0
        },
        /* @__PURE__ */ h("span", { className: "kms-pdf__toctext" }, item.text),
        item.page ? /* @__PURE__ */ h("span", { className: "kms-pdf__tocpage" }, item.page) : null
      )),
      kids.length ? /* @__PURE__ */ h("ul", { id, className: "kms-pdf__toc", hidden: !open }, kids.map(function(child, i) {
        return /* @__PURE__ */ h(PhonePdfTocItem, { key: i, item: child, depth: (props.depth || 0) + 1 });
      })) : null
    );
  }
  function PdfViewer(props) {
    var region = props.mode === "region";
    var toc = props.toc || [];
    var tocMode = props.tocMode || "hidden";
    var hasSide = !!props.children;
    var pinned = tocMode === "pinned" && !hasSide;
    var overlay = tocMode === "overlay" || tocMode === "pinned" && hasSide && props.tocOpen;
    var tocId = "kms-pdf-toc";
    var a4 = props.paper === "a4";
    var phone = props.layout === "phone";
    if (phone && props.contentsOnly) {
      return /* @__PURE__ */ h("nav", { className: "kms-pdf-toc--phone", "aria-label": "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430" }, toc.length ? /* @__PURE__ */ h("ul", { className: "kms-pdf__toc" }, toc.map(function(item, i) {
        return /* @__PURE__ */ h(PhonePdfTocItem, { key: i, item, depth: 1 });
      })) : /* @__PURE__ */ h("p", { className: "kms-pdf__none" }, "\u0412 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0435 \u043D\u0435\u0442 \u043E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u044F."));
    }
    var tocPanel = /* @__PURE__ */ h(
      "nav",
      {
        id: tocId,
        className: cx("kms-pdf__contents", overlay && "kms-pdf__contents--overlay"),
        "aria-label": "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430"
      },
      /* @__PURE__ */ h("div", { className: "kms-pdf__contentshead" }, /* @__PURE__ */ h("h2", { className: "kms-pdf__label" }, "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435", toc.length ? /* @__PURE__ */ h("span", { className: "kms-fragment__count" }, props.tocCount || toc.length) : null), /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          className: cx("kms-btn kms-btn--ghost kms-pdf__pin", pinned && "kms-pdf__pin--on"),
          "aria-pressed": pinned ? "true" : "false",
          "aria-label": "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u043E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
          title: pinned ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u043E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u043E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435"
        },
        /* @__PURE__ */ h(Icon, { name: "pin", size: 18 })
      ), overlay ? /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0421\u043A\u0440\u044B\u0442\u044C \u043E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435"
        }
      ) : null),
      toc.length ? pdfTocItems(toc, 1) : /* @__PURE__ */ h("p", { className: "kms-pdf__none" }, "\u0412 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0435 \u043D\u0435\u0442 \u043E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u044F.")
    );
    var sheet = function(extra) {
      return /* @__PURE__ */ h(
        "article",
        {
          className: cx(
            "kms-pdf__sheet",
            a4 && "kms-pdf__sheet--a4",
            extra && "kms-pdf__sheet--next"
          ),
          "aria-label": extra ? "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 " + (props.page + 1) + " \u0438\u0437 " + props.pages : "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 " + props.page + " \u0438\u0437 " + props.pages
        },
        extra ? extra : [
          props.source ? /* @__PURE__ */ h("p", { key: "s", className: "kms-pdf__source", lang: props.sourceLang }, props.source) : null,
          props.heading ? /* @__PURE__ */ h("h2", { key: "h", className: "kms-pdf__heading", lang: props.lang }, props.heading) : null,
          props.before ? /* @__PURE__ */ h("p", { key: "b", className: "kms-pdf__text", lang: props.lang }, renderParts(props.before)) : null,
          props.passage || region ? /* @__PURE__ */ h(
            "div",
            {
              key: "f",
              className: cx("kms-pdf__fragment", region && "kms-pdf__fragment--region"),
              lang: props.lang,
              "aria-label": region ? "\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C" : void 0
            },
            props.passage ? h(props.plain ? "span" : "mark", null, renderParts(props.passage)) : null,
            region ? /* @__PURE__ */ h(
              "span",
              {
                className: "kms-pdf__handle kms-pdf__handle--start",
                "aria-hidden": "true"
              }
            ) : null,
            region ? /* @__PURE__ */ h("span", { className: "kms-pdf__handle kms-pdf__handle--end", "aria-hidden": "true" }) : null
          ) : null,
          props.after ? /* @__PURE__ */ h("p", { key: "a", className: "kms-pdf__text", lang: props.lang }, renderParts(props.after)) : null,
          /* @__PURE__ */ h("p", { key: "n", className: "kms-pdf__folio" }, props.page)
        ]
      );
    };
    var toolbar = /* @__PURE__ */ h("div", { className: "kms-pdf__toolbar", role: "toolbar", "aria-label": "\u041F\u0440\u043E\u0441\u043C\u043E\u0442\u0440 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430" }, /* @__PURE__ */ h("div", { className: "kms-pdf__pages" }, /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        size: "sm",
        icon: "chevronLeft",
        iconOnly: true,
        ariaLabel: "\u041F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
        href: props.previousHref,
        disabled: props.page <= 1
      }
    ), /* @__PURE__ */ h(
      Field,
      {
        kind: "number",
        label: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
        hideLabel: true,
        inline: true,
        value: props.page,
        min: 1,
        max: props.pages,
        width: 72,
        suffix: "\u0438\u0437 " + props.pages
      }
    ), /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        size: "sm",
        icon: "chevronRight",
        iconOnly: true,
        ariaLabel: "\u0421\u043B\u0435\u0434\u0443\u044E\u0449\u0430\u044F \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430",
        href: props.nextHref,
        disabled: props.page >= props.pages
      }
    ), phone ? /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        icon: "list",
        iconOnly: true,
        ariaLabel: "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435",
        href: props.tocHref,
        expanded: !!props.tocOpen,
        className: "kms-pdf__toctoggle"
      }
    ) : null), /* @__PURE__ */ h(
      Field,
      {
        kind: "select",
        label: "\u041C\u0430\u0441\u0448\u0442\u0430\u0431",
        hideLabel: true,
        value: "fit",
        width: 150,
        options: [
          { value: "fit", label: props.zoom || "\u041F\u043E \u0448\u0438\u0440\u0438\u043D\u0435" },
          { value: "page", label: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0446\u0435\u043B\u0438\u043A\u043E\u043C" },
          { value: "100", label: "100 %" }
        ]
      }
    ), /* @__PURE__ */ h(Button, { variant: "text", icon: region ? "text" : "layout", href: props.modeHref }, region ? "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u0442\u0435\u043A\u0441\u0442" : "\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u044C \u043E\u0431\u043B\u0430\u0441\u0442\u044C"), phone ? null : /* @__PURE__ */ h("span", { className: "kms-pdf__spacer" }), phone ? null : /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        size: "sm",
        icon: "list",
        href: props.tocHref,
        controls: tocId,
        expanded: pinned || overlay,
        className: cx("kms-pdf__toctoggle", (pinned || overlay) && "kms-pdf__toctoggle--on")
      },
      "\u041E\u0433\u043B\u0430\u0432\u043B\u0435\u043D\u0438\u0435"
    ));
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx(
          "kms-pdf",
          phone && "kms-pdf--phone",
          !phone && (pinned || hasSide) && "kms-pdf--side"
        )
      },
      toolbar,
      /* @__PURE__ */ h("div", { className: "kms-pdf__body" }, /* @__PURE__ */ h("div", { className: "kms-pdf__stage" }, sheet(), a4 && props.next ? sheet(
        typeof props.next === "string" ? /* @__PURE__ */ h("p", { className: "kms-pdf__text" }, props.next) : props.next
      ) : null, !phone && overlay ? tocPanel : null, !phone && (tocMode === "overlay" || !hasSide) ? /* @__PURE__ */ h("span", { className: "kms-pdf__edge", "aria-hidden": "true" }) : null), !phone && pinned ? /* @__PURE__ */ h("aside", { className: "kms-pdf__side" }, tocPanel) : null, hasSide ? h(phone ? "div" : "aside", { className: "kms-pdf__side" }, props.children) : null),
      phone && props.fragmentHref ? /* @__PURE__ */ h("div", { className: "kms-pdf__fragment-action" }, /* @__PURE__ */ h(Button, { icon: region ? "layout" : "text", href: props.fragmentHref }, "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0441 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u043E\u043C")) : null
    );
  }

  // packages/ui/src/FragmentActions/index.tsx
  function FragmentActions(props) {
    var region = props.kind === "region";
    var comments = props.comments || [];
    return /* @__PURE__ */ h("div", { className: "kms-fragment" }, /* @__PURE__ */ h("section", { className: "kms-fragment__group", "aria-labelledby": "kms-fr-sel" }, /* @__PURE__ */ h("h2", { id: "kms-fr-sel", className: "kms-pdf__label" }, region ? "\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0441\u0442\u044C" : "\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u043D\u044B\u0439 \u0442\u0435\u043A\u0441\u0442"), props.copied ? /* @__PURE__ */ h("div", { className: "kms-fragment__copied", role: "status" }, /* @__PURE__ */ h("p", { className: "kms-fragment__ok" }, /* @__PURE__ */ h(Icon, { name: "check", size: 16, strokeWidth: 2 }), "\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u0430"), /* @__PURE__ */ h("p", { className: "kms-fragment__hint" }, props.copiedHint || "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u0435\u0451 \u0432 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443: \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0446\u0438\u0442\u0430\u0442\u0430 \u0441\u043E \u0441\u0441\u044B\u043B\u043A\u043E\u0439 \u043D\u0430 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A.")) : null, region && !props.composing ? /* @__PURE__ */ h("p", { className: "kms-fragment__hint" }, props.regionHint || "\u0421 \u043A\u043B\u0430\u0432\u0438\u0430\u0442\u0443\u0440\u044B: \u0441\u0442\u0440\u0435\u043B\u043A\u0438 \u0434\u0432\u0438\u0433\u0430\u044E\u0442 \u0443\u0433\u043E\u043B, Enter \u0437\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u0435\u0442 \u0435\u0433\u043E, Escape \u043E\u0442\u043C\u0435\u043D\u044F\u0435\u0442 \u0432\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435.") : null, props.composing ? null : /* @__PURE__ */ h("div", { className: "kms-fragment__actions" }, region ? /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: "layout", href: props.adjustHref }, "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0433\u0440\u0430\u043D\u0438\u0446\u044B") : null, /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", icon: "comment", href: props.commentHref }, "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u0442\u044C"), /* @__PURE__ */ h(
      Button,
      {
        variant: props.copied ? "secondary" : "primary",
        size: "sm",
        icon: "copy",
        href: props.copyHref
      },
      props.copied ? "\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u043D\u043E\u0432\u0430" : "\u041A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443 \u043D\u0430 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442"
    )), props.children), /* @__PURE__ */ h("section", { className: "kms-fragment__group", "aria-labelledby": "kms-fr-com" }, /* @__PURE__ */ h("h2", { id: "kms-fr-com", className: "kms-pdf__label" }, "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0438 \u043A \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0443", /* @__PURE__ */ h("span", { className: "kms-fragment__count" }, comments.length)), comments.length ? /* @__PURE__ */ h("ul", { className: "kms-fragment__comments" }, comments.map(function(c, i) {
      return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("p", { className: "kms-fragment__who" }, /* @__PURE__ */ h(Person, { name: c.author, size: 20 }), /* @__PURE__ */ h(
        "span",
        {
          className: cx(
            "kms-badge",
            c.audience === "group" ? "kms-badge--group" : "kms-badge--private"
          )
        },
        /* @__PURE__ */ h(
          Icon,
          {
            name: c.audience === "group" ? "users" : "lock",
            size: 12,
            strokeWidth: 1.8
          }
        ),
        c.audience === "group" ? "\u0413\u0440\u0443\u043F\u043F\u0435" : "\u0422\u043E\u043B\u044C\u043A\u043E \u043C\u043D\u0435"
      )), /* @__PURE__ */ h("p", { className: "kms-fragment__text" }, renderParts(c.text)), c.link ? /* @__PURE__ */ h("a", { href: c.link.href || "#", className: "kms-pagelink" }, /* @__PURE__ */ h(Icon, { name: "page", size: 15 }), c.link.text) : null);
    })) : /* @__PURE__ */ h("p", { className: "kms-pdf__none" }, "\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442.")));
  }

  // packages/ui/src/AudioPlayer/index.tsx
  function AudioPlayer(props) {
    if (props.local) {
      return /* @__PURE__ */ h("section", { className: "kms-player kms-player--local", "aria-label": "\u0410\u0443\u0434\u0438\u043E\u0437\u0430\u043F\u0438\u0441\u044C" }, /* @__PURE__ */ h(Icon, { name: "monitor", size: 22, strokeWidth: 1.5, color: "var(--navy)" }), /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("p", { className: "kms-player__title" }, "\u0410\u0443\u0434\u0438\u043E \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u043D\u0430 " + (props.device || "\u044D\u0442\u043E\u043C \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u0435")), /* @__PURE__ */ h("p", { className: "kms-player__meta" }, props.note || "\u0412 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u043E \u043F\u0435\u0440\u0435\u0434\u0430\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043F\u0440\u043E\u0441\u043B\u0443\u0448\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C \u0437\u0434\u0435\u0441\u044C \u043D\u0435\u043B\u044C\u0437\u044F.")));
    }
    return /* @__PURE__ */ h("section", { className: "kms-player", "aria-label": "\u0410\u0443\u0434\u0438\u043E\u0437\u0430\u043F\u0438\u0441\u044C " + (props.title || "") }, /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        icon: props.playing ? "pause" : "play",
        iconOnly: true,
        ariaLabel: props.playing ? "\u041F\u0430\u0443\u0437\u0430" : "\u0412\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438",
        onClick: props.onToggle
      }
    ), /* @__PURE__ */ h("div", { className: "kms-player__body" }, /* @__PURE__ */ h("p", { className: "kms-player__title" }, props.title), /* @__PURE__ */ h("div", { className: "kms-player__track" }, /* @__PURE__ */ h(
      "input",
      {
        type: "range",
        className: "kms-player__seek",
        min: 0,
        max: 100,
        value: props.onSeek ? props.value ?? 0 : void 0,
        defaultValue: props.onSeek ? void 0 : props.value || 0,
        onChange: props.onSeek ? (event) => props.onSeek?.(Number(event.currentTarget.value)) : void 0,
        "aria-label": "\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0434\u0435\u043D\u0438\u044F",
        "aria-valuetext": props.position + " \u0438\u0437 " + props.duration
      }
    ), /* @__PURE__ */ h("span", { className: "kms-player__time" }, props.position, " / ", props.duration))));
  }

  // packages/ui/src/TranscriptTable/index.tsx
  var React34 = __toESM(require_react(), 1);
  function PhoneTranscriptList(props) {
    var active = React34.useState(null);
    var edited = React34.useState({});
    var ed = props.editing || active[0];
    function save(index, text) {
      if (text === void 0) return;
      edited[1](Object.assign({}, edited[0], { [index]: text }));
      active[1](null);
    }
    return /* @__PURE__ */ h("ol", { className: "kms-transcript-list", "aria-label": props.caption || "\u0422\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442" }, (props.rows || []).map(function(r, i) {
      var open = ed && ed.index === i;
      var selected = r.current || r.found || open;
      var text = edited[0][i] ?? r.text;
      return /* @__PURE__ */ h(
        "li",
        {
          key: i,
          className: cx(
            "kms-transcript-list__line",
            selected && "kms-transcript-list__line--active"
          ),
          "aria-current": r.current ? "true" : void 0
        },
        /* @__PURE__ */ h("div", { className: "kms-transcript-list__head" }, /* @__PURE__ */ h("strong", null, r.speaker), props.seek ? /* @__PURE__ */ h(
          Button,
          {
            variant: "text",
            size: "sm",
            icon: "play",
            href: r.seekHref,
            ariaLabel: "\u0421\u043B\u0443\u0448\u0430\u0442\u044C \u0441 " + r.time
          },
          r.time
        ) : /* @__PURE__ */ h("span", { className: "kms-transcript-list__time" }, r.time), open ? null : /* @__PURE__ */ h(
          Button,
          {
            variant: "text",
            size: "sm",
            href: ed ? void 0 : r.editHref,
            disabled: !!ed,
            ariaLabel: "\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0435\u043F\u043B\u0438\u043A\u0443 " + r.speaker + ", " + r.time,
            onClick: r.editHref ? void 0 : function() {
              active[1]({ index: i, value: text });
            }
          },
          "\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C"
        )),
        open && ed ? /* @__PURE__ */ h("div", { className: "kms-transcript__edit" }, /* @__PURE__ */ h(
          Field,
          {
            kind: "textarea",
            label: "\u0420\u0435\u043F\u043B\u0438\u043A\u0430 " + r.speaker + ", " + r.time,
            hideLabel: true,
            value: ed.value ?? text,
            rows: 3,
            error: ed.error,
            onChange: props.editing ? void 0 : function(event) {
              active[1]({ index: i, value: event.target.value });
            }
          }
        ), /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(
          Button,
          {
            size: "sm",
            icon: ed.error ? "refresh" : "check",
            href: ed.saveHref,
            onClick: props.editing ? void 0 : function() {
              save(i, ed?.value);
            }
          },
          ed.error ? "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435" : "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"
        ), /* @__PURE__ */ h(
          Button,
          {
            variant: "secondary",
            size: "sm",
            href: ed.cancelHref,
            onClick: props.editing ? void 0 : function() {
              active[1](null);
            }
          },
          "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C"
        ))) : /* @__PURE__ */ h("p", null, text)
      );
    }));
  }
  function TranscriptTable(props) {
    if (props.layout === "phone") return h(PhoneTranscriptList, props);
    var ed = props.editing;
    return /* @__PURE__ */ h("table", { className: "kms-transcript" }, /* @__PURE__ */ h("caption", { className: "kms-vh" }, props.caption || "\u0422\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442"), /* @__PURE__ */ h("thead", null, /* @__PURE__ */ h("tr", null, /* @__PURE__ */ h("th", { scope: "col" }, "\u0412\u0440\u0435\u043C\u044F"), /* @__PURE__ */ h("th", { scope: "col" }, "\u0423\u0447\u0430\u0441\u0442\u043D\u0438\u043A"), /* @__PURE__ */ h("th", { scope: "col" }, "\u0420\u0435\u043F\u043B\u0438\u043A\u0430"), /* @__PURE__ */ h("th", { scope: "col" }, /* @__PURE__ */ h("span", { className: "kms-vh" }, "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F")))), /* @__PURE__ */ h("tbody", null, (props.rows || []).map(function(r, i) {
      var open = ed && ed.index === i;
      return /* @__PURE__ */ h(
        "tr",
        {
          key: i,
          className: cx(
            open && "kms-transcript__row--edit",
            r.found && "kms-transcript__row--found",
            r.current && "kms-transcript__row--current"
          ),
          "aria-current": r.current ? "true" : void 0
        },
        /* @__PURE__ */ h("td", { className: "kms-transcript__time" }, props.seek ? /* @__PURE__ */ h(
          "button",
          {
            type: "button",
            className: "kms-transcript__seek",
            "aria-label": "\u0421\u043B\u0443\u0448\u0430\u0442\u044C \u0441 " + r.time,
            onClick: props.onSeek ? () => props.onSeek?.(i) : void 0
          },
          /* @__PURE__ */ h(Icon, { name: "play", size: 13, strokeWidth: 1.8 }),
          r.time
        ) : r.time),
        /* @__PURE__ */ h("td", null, r.speaker),
        /* @__PURE__ */ h("td", null, open && ed ? /* @__PURE__ */ h("div", { className: "kms-transcript__edit" }, /* @__PURE__ */ h(
          Field,
          {
            kind: "textarea",
            label: "\u0420\u0435\u043F\u043B\u0438\u043A\u0430 " + r.speaker + ", " + r.time,
            hideLabel: true,
            value: ed.value ?? r.text,
            controlled: !!props.onChange,
            onChange: props.onChange ? (event) => props.onChange?.(event.target.value) : void 0,
            rows: 2,
            error: ed.error
          }
        ), /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(Button, { size: "sm", icon: ed.error ? "refresh" : "check", onClick: props.onSave, disabled: ed.saving }, ed.error ? "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u0435" : "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C"), /* @__PURE__ */ h(Button, { variant: "secondary", size: "sm", onClick: props.onCancel, disabled: ed.saving }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C"))) : r.text),
        /* @__PURE__ */ h("td", { className: "kms-transcript__act" }, open ? null : /* @__PURE__ */ h(
          Button,
          {
            variant: "text",
            disabled: !!ed,
            onClick: props.onEdit ? () => props.onEdit?.(i) : void 0,
            ariaLabel: "\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0440\u0435\u043F\u043B\u0438\u043A\u0443 " + r.speaker + ", " + r.time
          },
          "\u0418\u0441\u043F\u0440\u0430\u0432\u0438\u0442\u044C"
        ))
      );
    })));
  }

  // packages/ui/src/RecapDraft/index.tsx
  var React35 = __toESM(require_react(), 1);
  function RecapDraft(props) {
    var headingId = React35.useId();
    var destination = React35.useState(props.parent || "");
    var saveHref = props.saveByParent ? props.saveByParent[destination[0]] : props.saveHref;
    var missingParent = props.onSave ? !props.parent : props.saveByParent && !saveHref;
    return /* @__PURE__ */ h("section", { className: "kms-recap", "aria-labelledby": headingId }, /* @__PURE__ */ h("h2", { id: headingId, className: "kms-recap__title" }, props.title), props.source ? /* @__PURE__ */ h("p", { className: "kms-recap__meta" }, renderParts(props.source)) : null, /* @__PURE__ */ h(
      Field,
      {
        kind: "textarea",
        label: "\u0422\u0435\u043A\u0441\u0442 \u0440\u0435\u043A\u0430\u043F\u0430",
        value: props.text,
        controlled: !!props.onText,
        onChange: props.onText ? (event) => props.onText?.(event.target.value) : void 0,
        rows: props.rows || 4,
        hint: "\u0427\u0435\u0440\u043D\u043E\u0432\u0438\u043A \u043C\u043E\u0436\u043D\u043E \u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0434\u043E \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F."
      }
    ), /* @__PURE__ */ h("div", { className: "kms-recap__fields" }, /* @__PURE__ */ h(
      Field,
      {
        kind: "select",
        label: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043F\u043E\u0434 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435\u0439",
        value: props.parent,
        controlled: !!props.onParent,
        options: props.parents,
        hint: props.parentHint,
        onChange: props.onParent ? (event) => props.onParent?.(event.target.value) : props.saveByParent ? function(event) {
          destination[1](event.target.value);
        } : void 0
      }
    ), /* @__PURE__ */ h(
      Field,
      {
        kind: "select",
        label: "\u041A\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u0447\u0438\u0442\u0430\u0442\u044C",
        value: props.access,
        controlled: !!props.onAccess,
        onChange: props.onAccess ? (event) => props.onAccess?.(event.target.value) : void 0,
        options: props.accessOptions,
        hint: props.accessHint || "\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0430\u0443\u0434\u0438\u043E\u0437\u0430\u043F\u0438\u0441\u0438 \u0438 \u0442\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442\u0443 \u043D\u0435 \u043C\u0435\u043D\u044F\u0435\u0442\u0441\u044F."
      }
    )), /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(
      Button,
      {
        icon: "check",
        href: saveHref,
        onClick: props.onSave,
        disabled: props.saving,
        unavailable: missingParent,
        hint: missingParent ? "\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443." : void 0
      },
      "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443"
    ), /* @__PURE__ */ h(Button, { variant: "secondary", href: props.backHref, onClick: props.onBack }, "\u041A \u0442\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442\u0443"), /* @__PURE__ */ h(Button, { variant: "text", tone: "danger", icon: "trash", href: props.deleteHref, onClick: props.onDelete }, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A")), props.note ? /* @__PURE__ */ h("p", { className: "kms-recap__meta" }, renderParts(props.note)) : null);
  }

  // packages/ui/src/SettingsWindow/index.tsx
  var React36 = __toESM(require_react(), 1);
  function readSettingsPreview(key) {
    try {
      return JSON.parse(window.sessionStorage.getItem("kms:preview:settings:" + key) ?? "null") || {};
    } catch (_) {
      return {};
    }
  }
  function PhoneSettingsForm(props) {
    var config = props.config;
    var [values, setValues] = React36.useState(function() {
      var previous = config.prefill === false ? {} : readSettingsPreview(config.key);
      return Object.fromEntries(
        config.fields.map(function(field) {
          return [field.id, field.error ? field.value : previous[field.id] ?? field.value ?? ""];
        })
      );
    });
    var [errors, setErrors] = React36.useState(function() {
      return Object.fromEntries(
        config.fields.map(function(field) {
          return [field.id, field.error];
        })
      );
    });
    var follow = React36.useRef(null);
    function save(event) {
      event.preventDefault();
      const next = {};
      const invalid = {};
      config.fields.forEach(function(field) {
        var text = String(values[field.id] ?? "").trim();
        next[field.id] = text;
        if (field.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text))
          invalid[field.id] = "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u043B\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 ira@example.test.";
        else if (field.required && !text) invalid[field.id] = "\u0417\u0430\u043F\u043E\u043B\u043D\u0438\u0442\u0435 \u043F\u043E\u043B\u0435 \xAB" + field.label + "\xBB.";
      });
      setErrors(invalid);
      if (Object.keys(invalid).length) {
        var inputs = event.currentTarget.querySelectorAll("input, select, textarea");
        var first = config.fields.findIndex(function(field) {
          return invalid[field.id];
        });
        inputs[first]?.focus();
        return;
      }
      try {
        window.sessionStorage.setItem("kms:preview:settings:" + config.key, JSON.stringify(next));
      } catch (_) {
      }
      follow.current?.click();
    }
    return /* @__PURE__ */ h(
      "form",
      {
        className: "kms-settings__content",
        noValidate: true,
        onSubmit: save,
        "aria-label": props.label
      },
      config.fields.map(function(field) {
        return h(
          Field,
          Object.assign({}, field, {
            key: field.id,
            value: values[field.id],
            error: errors[field.id],
            onChange: function(event) {
              var value = event.target.value;
              setValues(function(previous) {
                return Object.assign({}, previous, { [field.id]: value });
              });
              setErrors(function(previous) {
                return Object.assign({}, previous, { [field.id]: void 0 });
              });
            }
          })
        );
      }),
      /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(Button, { type: "submit", icon: config.icon }, config.submitLabel), /* @__PURE__ */ h(Button, { variant: "secondary", href: config.cancelHref }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C")),
      /* @__PURE__ */ h("a", { hidden: true, tabIndex: -1, ref: follow, href: config.submitHref })
    );
  }
  function SettingsWindow(props) {
    var sections = props.sections || [];
    React36.useEffect(
      function() {
        if (!props.clearPreview) return;
        try {
          window.sessionStorage.removeItem("kms:preview:settings:" + props.clearPreview);
        } catch (_) {
        }
      },
      [props.clearPreview]
    );
    if (props.layout === "phone") {
      return /* @__PURE__ */ h("div", { className: "kms-settings--phone" }, props.form ? /* @__PURE__ */ h(PhoneSettingsForm, { config: props.form, label: props.sectionLabel }) : props.children ? /* @__PURE__ */ h("section", { className: "kms-settings__content", "aria-label": props.sectionLabel }, props.children) : /* @__PURE__ */ h("nav", { className: "kms-settings__nav", "aria-label": "\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A" }, sections.map(function(section, index) {
        return /* @__PURE__ */ h("div", { key: section.label || index, className: "kms-settings__group" }, section.label ? /* @__PURE__ */ h("p", null, section.label) : null, /* @__PURE__ */ h("ul", null, section.items.map(function(item) {
          return /* @__PURE__ */ h("li", { key: item.id }, /* @__PURE__ */ h("a", { href: item.href }, /* @__PURE__ */ h(Icon, { name: item.icon ?? "page", size: 19 }), item.label, /* @__PURE__ */ h(Icon, { name: "chevronRight", size: 18 })));
        })));
      })));
    }
    var interior = /* @__PURE__ */ h("div", { className: "kms-settings" }, /* @__PURE__ */ h("nav", { className: "kms-settings__nav", "aria-label": "\u0420\u0430\u0437\u0434\u0435\u043B\u044B \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A" }, sections.map(function(section, index) {
      return /* @__PURE__ */ h("div", { key: section.label || index, className: "kms-settings__group" }, section.label ? /* @__PURE__ */ h("p", null, section.label) : null, /* @__PURE__ */ h("ul", null, section.items.map(function(item) {
        return /* @__PURE__ */ h("li", { key: item.id }, /* @__PURE__ */ h(
          "a",
          {
            href: item.href || "#",
            "aria-current": props.active === item.id ? "page" : void 0,
            onClick: props.onNavigate ? function(event) {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              event.preventDefault();
              props.onNavigate(item.id);
            } : void 0
          },
          item.label
        ));
      })));
    })), /* @__PURE__ */ h(
      "section",
      {
        ref: props.sectionRef,
        tabIndex: props.sectionRef ? -1 : void 0,
        className: "kms-settings__content",
        "aria-label": props.sectionLabel
      },
      props.children
    ));
    if (props.background) {
      return h(
        "div",
        { className: "kms-settings__background", inert: inertAttribute(true), "aria-hidden": true },
        /* @__PURE__ */ h("p", { className: "kms-dialog__title" }, props.title || "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438"),
        interior
      );
    }
    return /* @__PURE__ */ h(
      Dialog,
      {
        title: props.title || "\u041D\u0430\u0441\u0442\u0440\u043E\u0439\u043A\u0438",
        width: 880,
        modal: props.modal,
        scrim: props.scrim,
        placement: props.placement,
        onOpenChange: props.onClose ? function(open) {
          if (!open) props.onClose();
        } : void 0,
        style: { boxSizing: "border-box", maxHeight: "calc(100vh - 48px)", overflow: "auto" }
      },
      interior
    );
  }

  // packages/ui/src/SettingRow/index.tsx
  function SettingRow(props) {
    var preview = props.preview;
    var value = preview ? readSettingsPreview(preview.key)[preview.field] : void 0;
    var description = value === void 0 ? props.description : preview?.labels ? preview.labels[value] : value;
    return /* @__PURE__ */ h("div", { className: "kms-settingrow" }, /* @__PURE__ */ h("div", { className: "kms-settingrow__text" }, /* @__PURE__ */ h("p", { lang: props.lang, className: "kms-settingrow__label" }, props.label), description ? /* @__PURE__ */ h("p", { className: "kms-settingrow__detail" }, renderParts(description)) : null), props.children ? /* @__PURE__ */ h("div", { className: "kms-settingrow__value" }, props.children) : null);
  }

  // packages/ui/src/MemberList/index.tsx
  function MemberList(props) {
    var items = props.items || [];
    var invite = props.invitePreview;
    var address = invite && readSettingsPreview(invite.key).email;
    if (address)
      items = [
        {
          name: address,
          meta: "\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430",
          pending: true,
          actionLabel: "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u0440\u0438\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435",
          actionHref: invite?.cancelHref
        }
      ];
    if (!items.length)
      return /* @__PURE__ */ h(
        EmptyState,
        {
          icon: "users",
          title: props.emptyTitle || "\u041D\u0435\u0442 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u043E\u0432",
          description: props.emptyDescription
        }
      );
    return /* @__PURE__ */ h("ul", { className: "kms-settingslist", "aria-label": props.label }, items.map(function(item) {
      return /* @__PURE__ */ h("li", { key: item.name, className: "kms-settingslist__row" }, item.pending ? /* @__PURE__ */ h(Icon, { name: "mail", size: 22, color: "var(--navy)" }) : /* @__PURE__ */ h(Avatar, { initial: item.name.charAt(0), size: 32, tone: item.you ? "amber" : "navy" }), /* @__PURE__ */ h("div", { className: "kms-memberlist__person" }, /* @__PURE__ */ h("strong", null, item.name), item.meta ? /* @__PURE__ */ h("span", null, item.meta) : null), item.role ? /* @__PURE__ */ h("span", { className: "kms-settingrow__detail" }, item.role) : null, !props.readOnly && item.actionLabel ? /* @__PURE__ */ h(
        Button,
        {
          variant: "text",
          tone: item.danger ? "danger" : void 0,
          onClick: item.onAction,
          href: item.actionHref,
          ariaLabel: item.actionLabel + ": " + item.name
        },
        item.actionLabel
      ) : null);
    }));
  }

  // packages/ui/src/AiConnection/index.tsx
  var React37 = __toESM(require_react(), 1);
  var AI_PROVIDERS = [
    { value: "openai", label: "OpenAI", address: "https://api.openai.com/v1" },
    { value: "anthropic", label: "Anthropic", address: "https://api.anthropic.com/v1" },
    { value: "google", label: "Google", address: "https://generativelanguage.googleapis.com/v1beta" },
    { value: "compatible", label: "\u0421\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u044B\u0439 \u0441 OpenAI" }
  ];
  var AI_TASKS = [
    {
      task: "speech",
      label: "\u0420\u0430\u0441\u043F\u043E\u0437\u043D\u0430\u0432\u0430\u043D\u0438\u0435 \u0440\u0435\u0447\u0438",
      description: "\u0422\u0440\u0430\u043D\u0441\u043A\u0440\u0438\u043F\u0442\u044B \u0430\u0443\u0434\u0438\u043E\u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435 KMS"
    },
    {
      task: "text",
      label: "\u0422\u0435\u043A\u0441\u0442\u044B \u0438 \u043A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435",
      description: "\u041A\u0440\u0430\u0442\u043A\u043E\u0435 \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u043D\u0438\u0435 \u0437\u0430\u043F\u0438\u0441\u0435\u0439 \u0438 \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A\u0438"
    },
    { task: "search", label: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043C\u044B\u0441\u043B\u0443", description: "\u041F\u043E\u0438\u0441\u043A \u043F\u043E \u0441\u043C\u044B\u0441\u043B\u0443 \u0438 \u043D\u0430 \u0434\u0440\u0443\u0433\u0438\u0445 \u044F\u0437\u044B\u043A\u0430\u0445" }
  ];
  function PhoneAiConnection(props) {
    var [providerId, setProvider] = React37.useState(props.provider || "openai");
    var [customAddress, setCustomAddress] = React37.useState(props.address || "");
    var [stage, setStage] = React37.useState(props.state || "empty");
    var [message, setMessage] = React37.useState(props.error || "");
    var [models, setModels] = React37.useState(props.models || []);
    var provider = AI_PROVIDERS.find(function(item) {
      return item.value === providerId;
    }) ?? AI_PROVIDERS[0];
    var address = provider.address || customAddress;
    var checking = stage === "checking";
    var form = React37.useRef(null);
    var timer = React37.useRef(void 0);
    var checked = React37.useRef(false);
    var usedKey = React37.useRef(false);
    var connectedHeading = React37.useRef(null);
    var disconnectDialog = React37.useRef(null);
    var disconnected = React37.useRef(false);
    React37.useEffect(function() {
      return function() {
        clearTimeout(timer.current);
      };
    }, []);
    React37.useEffect(
      function() {
        if (stage === "empty" && disconnected.current) {
          disconnected.current = false;
          form.current?.querySelector("select")?.focus();
        }
        if (!checked.current) return;
        if (stage === "connected") connectedHeading.current?.focus();
        else if (stage === "invalid" || stage === "unreachable")
          form.current?.querySelector("[aria-invalid=true]")?.focus();
      },
      [stage]
    );
    function clearError() {
      if (stage === "invalid" || stage === "unreachable") setStage("empty");
    }
    function selectProvider(event) {
      setProvider(event.target.value);
      clearError();
    }
    function check(event) {
      event.preventDefault();
      if (checking) return;
      checked.current = true;
      var key = event.currentTarget.querySelector("input[type=password]")?.value.trim() ?? "";
      var url;
      try {
        url = new URL(address);
      } catch (_) {
      }
      if (!url || !["https:", "http:"].includes(url.protocol) || url.username || url.password) {
        setMessage("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043F\u043E\u043B\u043D\u044B\u0439 \u0430\u0434\u0440\u0435\u0441 API, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 https://example.test/v1.");
        setStage("unreachable");
        return;
      }
      var local = /^(localhost$|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)|\.local$/i.test(
        url.hostname
      );
      if (!key && (providerId !== "compatible" || !local)) {
        setMessage("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043A\u043B\u044E\u0447 API \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430.");
        setStage("invalid");
        return;
      }
      usedKey.current = !!key;
      setStage("checking");
      const acceptedUrl = url;
      timer.current = setTimeout(function() {
        if (acceptedUrl.hostname.endsWith(".invalid")) {
          setMessage("\u0410\u0434\u0440\u0435\u0441 \u043D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 API \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.");
          setStage("unreachable");
        } else if (key === "demo-rejected") {
          setMessage("\u041F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u043A\u043B\u044E\u0447. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0435\u0433\u043E \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435.");
          setStage("invalid");
        } else {
          setModels((props.presets || {})[providerId] || []);
          setStage("connected");
        }
      }, 280);
    }
    function updateModel(task, changes) {
      setModels(function(earlier) {
        var row = earlier.find(function(item) {
          return item.task === task;
        }) || { task };
        return earlier.filter(function(item) {
          return item.task !== task;
        }).concat(Object.assign({}, row, changes));
      });
    }
    function closeDisconnect() {
      disconnectDialog.current?.close();
    }
    function disconnect() {
      closeDisconnect();
      checked.current = false;
      usedKey.current = false;
      disconnected.current = true;
      setModels([]);
      setStage("empty");
    }
    function withRecoveryBar(content, canResume2) {
      return props.recoveryTask ? /* @__PURE__ */ h("div", { className: "kms-ai-recovery" }, /* @__PURE__ */ h(
        MobileBar,
        {
          title: "\u0414\u043E\u0441\u0442\u0443\u043F \u043A AI",
          subtitle: "\u0410\u043A\u043A\u0430\u0443\u043D\u0442",
          titleHeading: true,
          more: false,
          backLabel: "\u041A \u0438\u0441\u0445\u043E\u0434\u043D\u043E\u043C\u0443 \u044D\u043A\u0440\u0430\u043D\u0443",
          backHref: canResume2 ? props.successHref : props.cancelHref
        }
      ), content) : content;
    }
    if (stage === "connected") {
      var recoveryModel = models.find(function(item) {
        return item.task === props.recoveryTask;
      });
      var canResume = recoveryModel && !recoveryModel.unsupported && !!(recoveryModel.value || "").trim();
      return withRecoveryBar(
        /* @__PURE__ */ h("div", { className: "kms-ai kms-ai--phone" }, /* @__PURE__ */ h("div", { ref: connectedHeading, role: "status", tabIndex: -1 }, /* @__PURE__ */ h(
          SettingRow,
          {
            label: provider.label,
            description: address + (checked.current ? usedKey.current ? " \xB7 \u043A\u043B\u044E\u0447 \u0441\u043A\u0440\u044B\u0442" : " \xB7 \u0431\u0435\u0437 \u043A\u043B\u044E\u0447\u0430" : props.suffix ? " \xB7 \u043A\u043B\u044E\u0447 \u2022\u2022\u2022\u2022 " + props.suffix : "")
          },
          /* @__PURE__ */ h(Select, { tone: "success" }, "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E")
        )), props.recoveryTask ? canResume ? /* @__PURE__ */ h(
          Notice,
          {
            title: "\u0414\u043E\u0441\u0442\u0443\u043F \u043A AI \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043D",
            description: props.returnDescription,
            icon: "check"
          },
          /* @__PURE__ */ h(Button, { href: props.successHref }, props.successLabel)
        ) : /* @__PURE__ */ h(
          Notice,
          {
            title: "\u0414\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438 \u043D\u0443\u0436\u043D\u0430 \u043C\u043E\u0434\u0435\u043B\u044C",
            description: "\u0412\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \u043C\u043E\u0434\u0435\u043B\u044C \u043D\u0438\u0436\u0435 \u0438\u043B\u0438 \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0434\u0440\u0443\u0433\u043E\u0433\u043E \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430.",
            icon: "warning",
            tone: "warning"
          }
        ) : null, /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(
          Button,
          {
            variant: "secondary",
            onClick: function() {
              checked.current = false;
              setStage("empty");
            }
          },
          "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435"
        ), props.disconnectDescription ? /* @__PURE__ */ h(
          Button,
          {
            variant: "text",
            tone: "danger",
            hasPopup: "dialog",
            onClick: function() {
              disconnectDialog.current?.showModal();
              disconnectDialog.current?.querySelector(".kms-btn--primary")?.focus();
            }
          },
          "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C"
        ) : props.removeHref ? /* @__PURE__ */ h(Button, { variant: "text", tone: "danger", href: props.removeHref }, "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C") : null), props.disconnectDescription ? /* @__PURE__ */ h(
          "dialog",
          {
            ref: disconnectDialog,
            className: "kms-ai__disconnect",
            role: "alertdialog",
            "aria-label": "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C AI?"
          },
          /* @__PURE__ */ h(
            BottomSheet,
            {
              title: "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C AI?",
              description: props.disconnectDescription,
              role: "presentation",
              modal: false,
              scrim: false,
              closable: false
            },
            /* @__PURE__ */ h("p", { className: "kms-settingrow__detail" }, provider.label),
            /* @__PURE__ */ h(SheetActions, { stack: true }, /* @__PURE__ */ h(Button, { variant: "secondary", tone: "danger", onClick: disconnect }, "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C AI"), /* @__PURE__ */ h(Button, { onClick: closeDisconnect }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C"))
          )
        ) : null, /* @__PURE__ */ h("div", { className: "kms-ai__models", role: "group", "aria-label": "\u041C\u043E\u0434\u0435\u043B\u0438 \u043F\u043E \u0437\u0430\u0434\u0430\u0447\u0430\u043C" }, /* @__PURE__ */ h("p", { className: "kms-ai__heading" }, "\u041C\u043E\u0434\u0435\u043B\u0438 \u043F\u043E \u0437\u0430\u0434\u0430\u0447\u0430\u043C"), AI_TASKS.map(function(task) {
          var model = models.find(function(item) {
            return item.task === task.task;
          }) || {};
          if (model.unsupported)
            return /* @__PURE__ */ h(SettingRow, { key: task.task, label: task.label, description: model.note }, /* @__PURE__ */ h(Select, null, "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E"));
          var options = model.options || [];
          var manual = model.manual || !options.length;
          var label = task.label + (manual ? " \xB7 ID \u043C\u043E\u0434\u0435\u043B\u0438" : " \xB7 \u043C\u043E\u0434\u0435\u043B\u044C");
          return /* @__PURE__ */ h(SettingRow, { key: task.task, label: task.label, description: task.description }, manual ? /* @__PURE__ */ h("div", { className: "kms-ai__manual" }, /* @__PURE__ */ h(
            Field,
            {
              key: "manual",
              label,
              hideLabel: true,
              placeholder: "ID \u043C\u043E\u0434\u0435\u043B\u0438",
              value: model.value,
              autoFocus: !!model.justOpened,
              onChange: function(event) {
                updateModel(task.task, { value: event.target.value });
              }
            }
          ), options.length ? /* @__PURE__ */ h(
            Button,
            {
              variant: "text",
              onClick: function() {
                updateModel(task.task, {
                  manual: false,
                  value: typeof options[0] === "string" ? options[0] : options[0].value
                });
              }
            },
            "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430"
          ) : null) : /* @__PURE__ */ h(
            Field,
            {
              key: "list",
              kind: "select",
              label,
              hideLabel: true,
              value: model.value,
              options: options.concat([{ value: "__manual", label: "\u0412\u0432\u0435\u0441\u0442\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E\u2026" }]),
              onChange: function(event) {
                var value = event.target.value;
                updateModel(
                  task.task,
                  value === "__manual" ? { manual: true, justOpened: true, value: "" } : { value }
                );
              }
            }
          ));
        }))),
        canResume
      );
    }
    return withRecoveryBar(
      /* @__PURE__ */ h(
        "form",
        {
          ref: form,
          className: "kms-ai kms-ai--phone",
          "aria-label": "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AI",
          "aria-busy": checking ? "true" : void 0,
          onSubmit: check
        },
        /* @__PURE__ */ h(
          Field,
          {
            kind: "select",
            label: "\u041F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440",
            value: providerId,
            options: AI_PROVIDERS,
            disabled: checking,
            onChange: selectProvider
          }
        ),
        /* @__PURE__ */ h(
          Field,
          {
            key: "address-" + providerId,
            label: "\u0410\u0434\u0440\u0435\u0441 API",
            value: address,
            readOnly: !!provider.address,
            disabled: checking,
            placeholder: "https://",
            hint: provider.address ? "\u0410\u0434\u0440\u0435\u0441 \u0437\u0430\u0434\u0430\u043D \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u043E\u043C." : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 API.",
            error: stage === "unreachable" ? message : void 0,
            onChange: function(event) {
              setCustomAddress(event.target.value);
              clearError();
            }
          }
        ),
        /* @__PURE__ */ h(
          Field,
          {
            key: "key-" + providerId,
            label: "\u041A\u043B\u044E\u0447 API",
            kind: "password",
            value: props.value,
            placeholder: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u043B\u044E\u0447",
            autoComplete: "off",
            disabled: checking,
            hint: providerId === "compatible" ? "\u0414\u043B\u044F \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0432 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0435\u0442\u0438 \u043A\u043B\u044E\u0447 \u043C\u043E\u0436\u043D\u043E \u043D\u0435 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C." : "\u041F\u043E\u0441\u043B\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u0438\u044F \u043A\u043B\u044E\u0447 \u0431\u0443\u0434\u0435\u0442 \u0441\u043A\u0440\u044B\u0442.",
            error: stage === "invalid" ? message : void 0,
            onChange: clearError
          }
        ),
        /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(Button, { type: "submit", icon: checking ? "refresh" : "link", disabled: checking }, checking ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026" : "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435"), props.cancelHref ? /* @__PURE__ */ h(Button, { variant: "secondary", href: props.cancelHref }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C") : null),
        /* @__PURE__ */ h("p", { className: "kms-settingrow__detail", role: "status" }, checking ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u0430\u0434\u0440\u0435\u0441 \u0438 \u043A\u043B\u044E\u0447. \u0412\u0432\u0435\u0434\u0451\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F." : "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u0443\u0441\u043F\u0435\u0448\u043D\u043E\u0439 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0438.")
      )
    );
  }
  function AiConnection(props) {
    if (props.layout === "phone") return h(PhoneAiConnection, props);
    var state = props.state || "empty";
    var provider = AI_PROVIDERS.filter(function(p) {
      return p.value === (props.provider || "openai");
    })[0] || AI_PROVIDERS[0];
    var compatible = provider.value === "compatible";
    var address = props.address || provider.address || "";
    if (state === "connected") {
      var models = props.models || [];
      return /* @__PURE__ */ h("div", { className: "kms-ai" }, /* @__PURE__ */ h(
        SettingRow,
        {
          label: provider.label,
          description: address + " \xB7 " + (props.suffix ? "\u043A\u043B\u044E\u0447 \u2022\u2022\u2022\u2022 " + props.suffix : "\u0431\u0435\u0437 \u043A\u043B\u044E\u0447\u0430")
        },
        /* @__PURE__ */ h(Select, { tone: "success" }, "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u043E")
      ), props.readOnly ? null : /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(Button, { variant: "secondary", href: props.editHref, onClick: props.onEdit }, "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435"), /* @__PURE__ */ h(
        Button,
        {
          variant: "text",
          tone: "danger",
          href: props.removeHref,
          onClick: props.onRemove
        },
        "\u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u044C"
      )), /* @__PURE__ */ h("div", { className: "kms-ai__models", role: "group", "aria-label": "\u041C\u043E\u0434\u0435\u043B\u0438 \u043F\u043E \u0437\u0430\u0434\u0430\u0447\u0430\u043C" }, /* @__PURE__ */ h("p", { className: "kms-ai__heading" }, "\u041C\u043E\u0434\u0435\u043B\u0438 \u043F\u043E \u0437\u0430\u0434\u0430\u0447\u0430\u043C"), /* @__PURE__ */ h("p", { className: "kms-settingrow__detail" }, "\u0421\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439 \u043F\u043E\u043B\u0443\u0447\u0435\u043D \u043E\u0442 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430. \u041D\u0443\u0436\u043D\u043E\u0439 \u043D\u0435\u0442 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u2014 \u0432\u044B\u0431\u0435\u0440\u0438\u0442\u0435 \xAB\u0412\u0432\u0435\u0441\u0442\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E\xBB."), AI_TASKS.map(function(task) {
        var m = models.filter(function(x) {
          return x.task === task.task;
        })[0] || {};
        if (m.unsupported) {
          return /* @__PURE__ */ h(
            SettingRow,
            {
              key: task.task,
              label: task.label,
              description: m.note || "\u0423 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430 \u043D\u0435\u0442 \u043C\u043E\u0434\u0435\u043B\u0438 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0437\u0430\u0434\u0430\u0447\u0438. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0437\u0430\u0434\u0430\u0447\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0442."
            },
            /* @__PURE__ */ h(Select, null, "\u041D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E")
          );
        }
        var options = (m.options || []).concat([
          { value: "__manual", label: "\u0412\u0432\u0435\u0441\u0442\u0438 \u0432\u0440\u0443\u0447\u043D\u0443\u044E\u2026" }
        ]);
        return /* @__PURE__ */ h(
          SettingRow,
          {
            key: task.task,
            label: task.label,
            description: m.manual ? task.description + " \xB7 ID \u043C\u043E\u0434\u0435\u043B\u0438 \u0432\u0432\u0435\u0434\u0451\u043D \u0432\u0440\u0443\u0447\u043D\u0443\u044E" : task.description
          },
          m.manual ? /* @__PURE__ */ h(
            Field,
            {
              label: task.label + " \xB7 ID \u043C\u043E\u0434\u0435\u043B\u0438",
              hideLabel: true,
              value: m.value,
              width: "300px",
              placeholder: "ID \u043C\u043E\u0434\u0435\u043B\u0438",
              autoFocus: m.justOpened,
              controlled: props.onModelChange ? true : void 0,
              onChange: props.onModelChange ? function(event) {
                props.onModelChange(task.task, event.target.value, true);
              } : void 0
            }
          ) : /* @__PURE__ */ h(
            Field,
            {
              kind: "select",
              label: task.label + " \xB7 \u043C\u043E\u0434\u0435\u043B\u044C",
              hideLabel: true,
              value: m.value,
              options,
              width: "300px",
              controlled: props.onModelChange ? true : void 0,
              onChange: props.onModelChange ? function(event) {
                var value = event.target.value;
                props.onModelChange(
                  task.task,
                  value === "__manual" ? "" : value,
                  value === "__manual"
                );
              } : void 0
            }
          )
        );
      })));
    }
    var checking = state === "checking";
    var change = props.onChange;
    function values(next) {
      var chosen = next.provider || provider.value;
      var preset = AI_PROVIDERS.filter(function(p) {
        return p.value === chosen;
      })[0];
      return {
        provider: chosen,
        address: next.address !== void 0 ? next.address : next.provider ? preset?.address || "" : props.address || "",
        key: next.key !== void 0 ? next.key : props.value || ""
      };
    }
    var keyHint = compatible ? "\u0414\u043B\u044F \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u0432 \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E\u0439 \u0441\u0435\u0442\u0438 \u043A\u043B\u044E\u0447 \u043C\u043E\u0436\u043D\u043E \u043D\u0435 \u0443\u043A\u0430\u0437\u044B\u0432\u0430\u0442\u044C." : "\u041A\u043B\u044E\u0447 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u0432 \u0432\u0430\u0448\u0435\u043C \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0435 \u0438 \u0432\u0438\u0434\u0435\u043D \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u0430\u043A \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0447\u0435\u0442\u044B\u0440\u0435 \u0441\u0438\u043C\u0432\u043E\u043B\u0430.";
    var addressHint = compatible ? "\u041D\u0430\u043F\u0440\u0438\u043C\u0435\u0440, https://openrouter.ai/api/v1. \u0411\u0435\u0437 \u043A\u043E\u0441\u043E\u0439 \u0447\u0435\u0440\u0442\u044B \u0432 \u043A\u043E\u043D\u0446\u0435." : "\u0410\u0434\u0440\u0435\u0441 \u0437\u0430\u0434\u0430\u043D \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u043E\u043C.";
    return /* @__PURE__ */ h(
      "form",
      {
        className: "kms-ai",
        "aria-label": "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 AI",
        "aria-busy": checking ? "true" : void 0,
        onSubmit: function(e) {
          e.preventDefault();
          if (change && !checking && props.onCheck) props.onCheck();
        }
      },
      /* @__PURE__ */ h(
        Field,
        {
          kind: "select",
          label: "\u041F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440",
          value: provider.value,
          options: AI_PROVIDERS,
          width: "320px",
          controlled: change ? true : void 0,
          disabled: change && checking ? true : void 0,
          onChange: change ? function(event) {
            change(values({ provider: event.target.value }));
          } : void 0
        }
      ),
      /* @__PURE__ */ h(
        Field,
        {
          label: "\u0410\u0434\u0440\u0435\u0441 API",
          value: address,
          controlled: change ? true : void 0,
          onChange: change ? function(event) {
            change(values({ address: event.target.value }));
          } : void 0,
          readOnly: !compatible,
          placeholder: compatible ? "https://" : void 0,
          hint: addressHint,
          error: state === "unreachable" ? props.error || "\u0410\u0434\u0440\u0435\u0441 \u043D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0435\u0442. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0430\u0434\u0440\u0435\u0441 \u0438 \u0447\u0442\u043E \u0441\u0435\u0440\u0432\u0435\u0440 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D \u0438\u0437 \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0430." : void 0
        }
      ),
      /* @__PURE__ */ h(
        Field,
        {
          label: compatible ? "\u041A\u043B\u044E\u0447 API (\u043D\u0435\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E)" : "\u041A\u043B\u044E\u0447 API",
          kind: "password",
          value: props.value,
          controlled: change ? true : void 0,
          onChange: change ? function(event) {
            change(values({ key: event.target.value }));
          } : void 0,
          placeholder: "\u0412\u0441\u0442\u0430\u0432\u044C\u0442\u0435 \u043A\u043B\u044E\u0447",
          autoComplete: "off",
          hint: keyHint,
          error: state === "invalid" ? props.error || "\u041F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440 \u043E\u0442\u043A\u043B\u043E\u043D\u0438\u043B \u043A\u043B\u044E\u0447. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0435\u0433\u043E \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u0435." : void 0
        }
      ),
      /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(
        Button,
        {
          type: "submit",
          icon: checking ? "refresh" : "link",
          disabled: checking,
          className: checking ? "kms-ai__checking" : void 0,
          onClick: change ? void 0 : props.onCheck
        },
        checking ? "\u041F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u043C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435\u2026" : "\u041F\u0440\u043E\u0432\u0435\u0440\u0438\u0442\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435"
      ), props.cancelHref || props.onCancel ? /* @__PURE__ */ h(Button, { variant: "secondary", href: props.cancelHref, onClick: props.onCancel }, "\u041E\u0442\u043C\u0435\u043D\u0430") : null),
      /* @__PURE__ */ h("p", { className: "kms-settingrow__detail", role: "status" }, checking ? "\u041E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C \u043F\u0440\u043E\u0431\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u043E\u0441 \u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u043C \u0441\u043F\u0438\u0441\u043E\u043A \u043C\u043E\u0434\u0435\u043B\u0435\u0439. \u0412\u0432\u0435\u0434\u0451\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F." : "\u041F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F, \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043F\u0440\u043E\u0439\u0434\u0451\u0442.")
    );
  }

  // packages/ui/src/SourceVersionList/index.tsx
  function SourceVersionList(props) {
    var items = props.items || [];
    if (!items.length)
      return /* @__PURE__ */ h(
        EmptyState,
        {
          icon: "page",
          title: props.emptyTitle || "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 \u043F\u0440\u0430\u0432\u0438\u043B \u043D\u0435\u0442",
          description: props.emptyDescription
        }
      );
    if (props.moduleForm)
      return /* @__PURE__ */ h(
        PhoneSettingsForm,
        {
          label: "\u0412\u0435\u0440\u0441\u0438\u0438 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u043E\u0432 \u043F\u0440\u0430\u0432\u0438\u043B",
          config: Object.assign({}, props.moduleForm, {
            icon: "check",
            submitLabel: "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0432\u0435\u0440\u0441\u0438\u0438",
            fields: items.map(function(item) {
              return {
                id: item.title,
                label: item.title + " \xB7 \u0432\u0435\u0440\u0441\u0438\u044F",
                kind: "select",
                value: item.version,
                options: item.versions
              };
            })
          })
        }
      );
    return /* @__PURE__ */ h("ul", { className: "kms-settingslist", "aria-label": "\u0418\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u043F\u0440\u0430\u0432\u0438\u043B" }, items.map(function(item) {
      return /* @__PURE__ */ h("li", { key: item.title }, /* @__PURE__ */ h(SettingRow, { label: item.title, lang: item.lang, description: item.description }, props.readOnly ? item.version : /* @__PURE__ */ h(
        Field,
        {
          kind: "select",
          label: item.title + " \xB7 \u0432\u0435\u0440\u0441\u0438\u044F",
          hideLabel: true,
          value: item.version,
          options: item.versions,
          controlled: props.onVersionChange ? true : void 0,
          onChange: props.onVersionChange ? function(event) {
            props.onVersionChange(item.title, event.target.value);
          } : void 0
        }
      )));
    }));
  }

  // packages/ui/src/FilterBuilder/index.tsx
  function filterCondition(condition, index) {
    if ("conditions" in condition) return /* @__PURE__ */ h(FilterGroup, { key: index, group: condition, depth: 1 });
    var name = "\u0423\u0441\u043B\u043E\u0432\u0438\u0435 " + (index + 1);
    return /* @__PURE__ */ h("div", { key: index, className: "kms-filterline", role: "group", "aria-label": name }, /* @__PURE__ */ h(
      Field,
      {
        kind: "select",
        label: "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E",
        options: condition.properties,
        value: condition.property,
        controlled: !!condition.onProperty,
        onChange: condition.onProperty ? (e) => condition.onProperty?.(e.target.value) : void 0
      }
    ), /* @__PURE__ */ h(
      Field,
      {
        kind: "select",
        label: "\u0423\u0441\u043B\u043E\u0432\u0438\u0435",
        options: condition.operators,
        value: condition.operator,
        controlled: !!condition.onOperator,
        onChange: condition.onOperator ? (e) => condition.onOperator?.(e.target.value) : void 0
      }
    ), /* @__PURE__ */ h(
      Field,
      {
        kind: condition.values ? "select" : "text",
        label: "\u0417\u043D\u0430\u0447\u0435\u043D\u0438\u0435",
        options: condition.values,
        value: condition.value,
        controlled: !!condition.onValue,
        onChange: condition.onValue ? (e) => condition.onValue?.(e.target.value) : void 0
      }
    ), /* @__PURE__ */ h(
      Button,
      {
        size: "sm",
        variant: "ghost",
        icon: "close",
        iconOnly: true,
        ariaLabel: "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435 " + (index + 1),
        onClick: condition.onRemove
      }
    ));
  }
  function FilterGroup(props) {
    var group = props.group;
    return /* @__PURE__ */ h("fieldset", { className: "kms-filtergroup" }, /* @__PURE__ */ h("legend", { className: "kms-vh" }, props.depth ? "\u0412\u043B\u043E\u0436\u0435\u043D\u043D\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430" : "\u0413\u0440\u0443\u043F\u043F\u0430 \u0443\u0441\u043B\u043E\u0432\u0438\u0439"), /* @__PURE__ */ h("div", { className: "kms-filtergroup__heading" }, /* @__PURE__ */ h("span", { "aria-hidden": "true" }, props.depth ? "\u0412\u043B\u043E\u0436\u0435\u043D\u043D\u0430\u044F \u0433\u0440\u0443\u043F\u043F\u0430" : "\u0413\u0440\u0443\u043F\u043F\u0430 \u0443\u0441\u043B\u043E\u0432\u0438\u0439"), /* @__PURE__ */ h(
      Field,
      {
        label: "\u0412\u044B\u043F\u043E\u043B\u043D\u0435\u043D\u044B \u0443\u0441\u043B\u043E\u0432\u0438\u044F",
        hideLabel: true,
        kind: "select",
        options: [
          { value: "\u0418", label: "\u0418 \xB7 \u0432\u0441\u0435" },
          { value: "\u0418\u041B\u0418", label: "\u0418\u041B\u0418 \xB7 \u043B\u044E\u0431\u043E\u0435" }
        ],
        value: group.operator,
        controlled: !!group.onOperator,
        onChange: group.onOperator ? (e) => group.onOperator?.(e.target.value === "\u0418\u041B\u0418" ? "\u0418\u041B\u0418" : "\u0418") : void 0
      }
    )), (group.conditions || []).map(filterCondition), /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(Button, { size: "sm", variant: "text", icon: "plus", onClick: group.onAdd }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0443\u0441\u043B\u043E\u0432\u0438\u0435"), /* @__PURE__ */ h(Button, { size: "sm", variant: "text", onClick: group.onAddGroup }, "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443"), group.onRemove && /* @__PURE__ */ h(Button, { size: "sm", variant: "text", onClick: group.onRemove }, "\u0423\u0434\u0430\u043B\u0438\u0442\u044C \u0433\u0440\u0443\u043F\u043F\u0443")));
  }
  function FilterBuilder(props) {
    if (props.layout === "phone")
      return /* @__PURE__ */ h("section", { className: "kms-dbpanel kms-dbpanel--sheet", "aria-label": "\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440" }, /* @__PURE__ */ h(FilterGroup, { group: props.group }));
    return /* @__PURE__ */ h("section", { className: "kms-dbpanel", "aria-label": "\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440" }, /* @__PURE__ */ h("h2", null, "\u0420\u0430\u0441\u0448\u0438\u0440\u0435\u043D\u043D\u044B\u0439 \u0444\u0438\u043B\u044C\u0442\u0440"), /* @__PURE__ */ h(FilterGroup, { group: props.group }), /* @__PURE__ */ h("div", { className: "kms-actions" }, /* @__PURE__ */ h(Button, { size: "sm", href: props.applyHref, onClick: props.onApply }, "\u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C"), /* @__PURE__ */ h(Button, { size: "sm", variant: "secondary", href: props.cancelHref, onClick: props.onCancel }, "\u041E\u0442\u043C\u0435\u043D\u0430")));
  }

  // packages/ui/src/PropertyMenu/index.tsx
  function PropertyMenu(props) {
    if (props.layout === "phone")
      return /* @__PURE__ */ h(
        SheetMenu,
        {
          label: "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E: " + props.title,
          items: (props.items || []).map(function(item) {
            return {
              icon: item.icon,
              label: item.label,
              danger: item.icon === "trash",
              unavailable: item.unavailable,
              hint: item.unavailable ? item.hint : void 0
            };
          })
        }
      );
    return /* @__PURE__ */ h("section", { className: "kms-menu kms-dbmenu", "aria-label": "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u043E: " + props.title }, /* @__PURE__ */ h("div", { className: "kms-dbmenu__head" }, /* @__PURE__ */ h("h2", null, props.title), /* @__PURE__ */ h("p", null, props.type)), (props.items || []).map(function(item) {
      return /* @__PURE__ */ h(
        Button,
        {
          key: item.label,
          size: "sm",
          variant: "ghost",
          icon: item.icon,
          href: item.href,
          unavailable: item.unavailable,
          hint: item.hint,
          onClick: item.onClick
        },
        item.label
      );
    }));
  }

  // packages/ui/src/RecordPeek/index.tsx
  var React38 = __toESM(require_react(), 1);
  function RecordPeek(props) {
    var id = React38.useId ? React38.useId() : "kms-record-peek";
    var close = /* @__PURE__ */ h(
      Button,
      {
        size: "sm",
        variant: "ghost",
        icon: "close",
        iconOnly: true,
        ariaLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0431\u043E\u043A\u043E\u0432\u043E\u0439 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440",
        href: props.closeHref,
        onClick: props.onClose
      }
    );
    var expand = /* @__PURE__ */ h(
      Button,
      {
        size: "sm",
        variant: "ghost",
        icon: "externalLink",
        iconOnly: true,
        ariaLabel: "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043A\u0430\u043A \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443",
        href: props.expandHref,
        onClick: props.onExpand
      }
    );
    if (props.layout !== "split") {
      return /* @__PURE__ */ h("aside", { className: "kms-recordpeek", "aria-labelledby": id }, /* @__PURE__ */ h("header", { className: "kms-recordpeek__head" }, /* @__PURE__ */ h("h2", { id }, /* @__PURE__ */ h(Icon, { name: props.icon || "card", size: 20, color: "var(--navy)" }), props.titleEditable ? /* @__PURE__ */ h(
        TitleInput,
        {
          title: props.title,
          label: props.titleLabel,
          onChange: props.onTitleChange,
          onCommit: props.onTitleCommit
        }
      ) : props.title), /* @__PURE__ */ h("div", { className: "kms-actions" }, expand, close)), props.children);
    }
    var width = props.width || 50;
    var save = props.save ? SAVE_STATES[props.save] : null;
    return /* @__PURE__ */ h(
      "aside",
      {
        className: "kms-recordpeek kms-recordpeek--split",
        "aria-labelledby": id,
        style: props.width ? { flex: "0 0 " + width + "%" } : void 0
      },
      !props.expanded && /* @__PURE__ */ h(
        "div",
        {
          className: "kms-recordpeek__resize",
          role: "separator",
          tabIndex: 0,
          "aria-orientation": "vertical",
          "aria-label": "\u0428\u0438\u0440\u0438\u043D\u0430 \u0431\u043E\u043A\u043E\u0432\u043E\u0433\u043E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0430",
          "aria-valuemin": 30,
          "aria-valuemax": 70,
          "aria-valuenow": width,
          "aria-valuetext": width + "% \u043E\u043A\u043D\u0430",
          "data-active": props.resizing ? "true" : void 0,
          onKeyDown: props.onResizeKeyDown,
          onPointerDown: props.onResizePointerDown,
          onPointerMove: props.onResizePointerMove,
          onPointerUp: props.onResizePointerUp,
          onPointerCancel: props.onResizePointerUp
        }
      ),
      /* @__PURE__ */ h("div", { className: "kms-recordpeek__bar" }, props.headerStart ?? (props.breadcrumbs ? /* @__PURE__ */ h(Breadcrumbs, { items: props.breadcrumbs }) : /* @__PURE__ */ h("span", null)), /* @__PURE__ */ h("div", { className: "kms-recordpeek__tools" }, save ? /* @__PURE__ */ h("span", { role: "status", className: cx("kms-savestate", "kms-savestate--" + props.save) }, /* @__PURE__ */ h(Icon, { name: save.icon, size: 15, strokeWidth: 1.8 }), save.text) : null, !props.expanded && expand, close)),
      /* @__PURE__ */ h("div", { className: "kms-recordpeek__page" }, /* @__PURE__ */ h(
        "h2",
        {
          id,
          className: "kms-pagetitle kms-recordpeek__title",
          ref: props.titleRef,
          tabIndex: props.titleRef ? -1 : void 0
        },
        props.titleEditable ? /* @__PURE__ */ h(
          TitleInput,
          {
            title: props.title,
            label: props.titleLabel,
            onChange: props.onTitleChange,
            onCommit: props.onTitleCommit
          }
        ) : props.title
      ), props.children)
    );
  }

  // packages/ui/src/PropertyList/index.tsx
  function propertyPicker(editing) {
    return /* @__PURE__ */ h(
      "div",
      {
        className: "kms-menu kms-propertylist__picker",
        role: "dialog",
        "aria-label": editing.label || "\u0412\u044B\u0431\u043E\u0440 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F"
      },
      /* @__PURE__ */ h(
        Field,
        {
          kind: "search",
          label: editing.searchLabel || "\u041D\u0430\u0439\u0434\u0438\u0442\u0435 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442",
          hideLabel: true,
          placeholder: editing.searchLabel || "\u041D\u0430\u0439\u0434\u0438\u0442\u0435 \u0438\u043B\u0438 \u0441\u043E\u0437\u0434\u0430\u0439\u0442\u0435 \u0432\u0430\u0440\u0438\u0430\u043D\u0442",
          value: editing.query
        }
      ),
      /* @__PURE__ */ h(
        "ul",
        {
          className: "kms-propertylist__options",
          role: "listbox",
          "aria-label": editing.label || "\u0412\u0430\u0440\u0438\u0430\u043D\u0442\u044B"
        },
        (editing.options || []).map(function(o, i) {
          return /* @__PURE__ */ h(
            "li",
            {
              key: i,
              role: "option",
              "aria-selected": o.selected ? "true" : "false",
              className: cx(
                "kms-propertylist__option",
                o.selected && "kms-propertylist__option--on"
              )
            },
            /* @__PURE__ */ h(Select, { tone: o.tone }, o.label),
            o.selected ? /* @__PURE__ */ h(Icon, { name: "check", size: 16, color: "var(--navy)" }) : null
          );
        })
      )
    );
  }
  function PropertyList(props) {
    var items = (props.items || []).filter(function(item) {
      var empty = item.value == null || item.value === "" || Array.isArray(item.value) && !item.value.length;
      return item.visibility !== "hidden" && (item.visibility !== "whenFilled" || !empty);
    });
    var list = /* @__PURE__ */ h(
      "dl",
      {
        className: cx("kms-propertylist", props.editable && "kms-propertylist--editable"),
        "aria-label": props.label || "\u0421\u0432\u043E\u0439\u0441\u0442\u0432\u0430 \u0437\u0430\u043F\u0438\u0441\u0438"
      },
      items.map(function(item) {
        var values = Array.isArray(item.value) ? item.value : [item.value];
        var empty = item.value == null || item.value === "" || Array.isArray(item.value) && !item.value.length;
        var shown = empty ? props.editable ? /* @__PURE__ */ h("span", { className: "kms-table__muted" }, "\u041F\u0443\u0441\u0442\u043E") : renderCell(null) : values.map(function(value, index) {
          return /* @__PURE__ */ h(Fragment2, { key: index }, renderCell(value));
        });
        return /* @__PURE__ */ h(Fragment2, { key: item.label }, /* @__PURE__ */ h("dt", null, item.icon ? /* @__PURE__ */ h(Icon, { name: item.icon, size: 16, color: "var(--navy)" }) : null, item.label), /* @__PURE__ */ h(
          "dd",
          {
            "data-editing": item.editing || item.editor ? "true" : void 0,
            "data-interactive": props.editable && item.onEdit ? "true" : void 0
          },
          props.editable && !item.locked && !item.onEdit ? h(item.editHref ? "a" : "button", {
            type: item.editHref ? void 0 : "button",
            href: item.editHref,
            onClick: item.onEdit,
            className: "kms-propertylist__edit",
            "aria-label": "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB" + item.label + "\xBB",
            "aria-haspopup": item.onEdit ? void 0 : "dialog",
            "aria-expanded": item.editing || item.editor ? "true" : "false"
          }) : null,
          item.editor || /* @__PURE__ */ h("span", { className: "kms-propertylist__value" }, shown),
          props.editable && !item.locked && item.onEdit && /* @__PURE__ */ h(
            Button,
            {
              size: "sm",
              variant: "ghost",
              icon: "edit",
              iconOnly: true,
              ariaLabel: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \xAB" + item.label + "\xBB",
              expanded: !!item.editor,
              onClick: item.onEdit
            }
          ),
          item.editing && props.layout !== "phone" ? propertyPicker(item.editing) : null
        ));
      })
    );
    if (!props.editable) return list;
    return /* @__PURE__ */ h("div", { className: "kms-propertylist__wrap" }, list, !props.hideAdd && /* @__PURE__ */ h(
      Button,
      {
        size: "sm",
        variant: "ghost",
        icon: "plus",
        href: props.addHref,
        onClick: props.onAdd,
        className: "kms-propertylist__add"
      },
      "\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u0441\u0432\u043E\u0439\u0441\u0442\u0432\u043E"
    ));
  }

  // packages/ui/src/TemplateMenu/index.tsx
  function TemplateMenu(props) {
    if (props.layout === "phone")
      return /* @__PURE__ */ h(
        SheetMenu,
        {
          label: "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C",
          items: [
            { icon: "plus", label: "\u041F\u0443\u0441\u0442\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C", href: props.blankHref },
            { heading: "\u0428\u0430\u0431\u043B\u043E\u043D\u044B" }
          ].concat(
            (props.items || []).map(function(item) {
              return { icon: "page", label: item.name, href: item.createHref };
            })
          ).concat(
            props.readOnly ? [] : [
              { separator: true },
              { icon: "edit", label: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D\u044B", chevron: true, href: props.editHref },
              { icon: "plus", label: "\u041D\u043E\u0432\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D", href: props.createTemplateHref }
            ]
          )
        }
      );
    return /* @__PURE__ */ h("section", { className: "kms-menu kms-dbmenu", "aria-label": "\u0428\u0430\u0431\u043B\u043E\u043D\u044B \u0437\u0430\u043F\u0438\u0441\u0435\u0439" }, /* @__PURE__ */ h("div", { className: "kms-dbmenu__head" }, /* @__PURE__ */ h("h2", null, "\u0421\u043E\u0437\u0434\u0430\u0442\u044C \u0437\u0430\u043F\u0438\u0441\u044C")), /* @__PURE__ */ h(Button, { size: "sm", variant: "ghost", icon: "plus", href: props.blankHref, onClick: props.onBlank }, "\u041F\u0443\u0441\u0442\u0430\u044F \u0437\u0430\u043F\u0438\u0441\u044C"), /* @__PURE__ */ h("div", { className: "kms-menu__sep" }), /* @__PURE__ */ h("p", { className: "kms-menu__foot" }, "\u0428\u0430\u0431\u043B\u043E\u043D\u044B"), (props.items || []).map(function(item) {
      return /* @__PURE__ */ h("div", { key: item.name, className: "kms-dbtemplate" }, /* @__PURE__ */ h(Button, { size: "sm", variant: "ghost", icon: "page", href: item.createHref, onClick: item.onCreate }, item.name), props.readOnly ? null : /* @__PURE__ */ h(
        Button,
        {
          size: "sm",
          variant: "ghost",
          icon: "edit",
          iconOnly: true,
          ariaLabel: "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0448\u0430\u0431\u043B\u043E\u043D \xAB" + item.name + "\xBB",
          href: item.editHref,
          onClick: item.onEdit
        }
      ));
    }), props.readOnly ? null : /* @__PURE__ */ h(Button, { size: "sm", variant: "text", icon: "plus", href: props.createTemplateHref, onClick: props.onCreateTemplate }, "\u041D\u043E\u0432\u044B\u0439 \u0448\u0430\u0431\u043B\u043E\u043D"));
  }

  // packages/ui/src/BoardCanvas/index.tsx
  var React41 = __toESM(require_react(), 1);

  // packages/ui/src/BoardItem/index.tsx
  var React39 = __toESM(require_react(), 1);
  function num(v, d) {
    var n = Number(v);
    return v === void 0 || v === null || isNaN(n) ? d : n;
  }
  function BoardItem(props) {
    var kind = props.kind || "note";
    var x = num(props.x, 0), y = num(props.y, 0);
    var arrowId = React39.useId ? React39.useId() : "kms-ar";
    if (kind === "arrow") {
      var x2 = num(props.x2, x + 120), y2 = num(props.y2, y);
      var left = Math.min(x, x2) - 10, top = Math.min(y, y2) - 10, w = Math.abs(x2 - x) + 20, hgt = Math.abs(y2 - y) + 20;
      return /* @__PURE__ */ h(
        "svg",
        {
          className: cx(
            "kms-bitem",
            "kms-bitem--arrow",
            !props.readOnly && "kms-bitem--editable",
            props.selected && "kms-bitem--selected"
          ),
          style: { left, top, width: w, height: hgt },
          viewBox: "0 0 " + w + " " + hgt,
          role: "img",
          "aria-label": props.label || "\u0421\u0442\u0440\u0435\u043B\u043A\u0430",
          ...props.itemProps
        },
        /* @__PURE__ */ h("defs", null, /* @__PURE__ */ h(
          "marker",
          {
            id: arrowId,
            viewBox: "0 0 10 10",
            refX: 8,
            refY: 5,
            markerWidth: 7,
            markerHeight: 7,
            orient: "auto-start-reverse"
          },
          /* @__PURE__ */ h("path", { d: "M0 0L10 5L0 10z", fill: "currentColor" })
        )),
        /* @__PURE__ */ h(
          "line",
          {
            x1: x - left,
            y1: y - top,
            x2: x2 - left,
            y2: y2 - top,
            stroke: "currentColor",
            strokeWidth: 2,
            strokeLinecap: "round",
            markerEnd: "url(#" + arrowId + ")"
          }
        )
      );
    }
    var style = { left: x, top: y, width: num(props.w, 200), height: num(props.h, void 0) };
    var handles = props.selected && !props.readOnly ? ["nw", "ne", "sw", "se"].map(function(c) {
      return /* @__PURE__ */ h(
        "span",
        {
          key: c,
          className: "kms-bitem__handle kms-bitem__handle--" + c,
          "aria-hidden": "true"
        }
      );
    }) : null;
    var cls = cx(
      "kms-bitem",
      "kms-bitem--" + kind,
      kind === "note" && "kms-bitem--tone-" + (props.tone || "amber"),
      kind === "shape" && props.shape === "ellipse" && "kms-bitem--ellipse",
      // An editor drags and resizes items: the move cursor, no text selection, no native drag (F-60).
      !props.readOnly && "kms-bitem--editable",
      props.selected && "kms-bitem--selected"
    );
    if (kind === "hidden") {
      return /* @__PURE__ */ h("div", { className: cls, style, role: "note", ...props.itemProps }, /* @__PURE__ */ h(Icon, { name: "lock", size: 18, color: "var(--ink-muted)" }), /* @__PURE__ */ h("span", null, /* @__PURE__ */ h("strong", null, "\u041D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0430 \u043A \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B\u0443"), /* @__PURE__ */ h("span", null, "\u0415\u0433\u043E \u0432\u0438\u0434\u044F\u0442 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u043C.")), handles);
    }
    if (kind === "page") {
      return /* @__PURE__ */ h(
        "a",
        {
          className: cls,
          style,
          href: props.href || "#",
          draggable: props.readOnly ? void 0 : false,
          ...props.itemProps
        },
        /* @__PURE__ */ h("span", { className: "kms-bitem__kind" }, /* @__PURE__ */ h(Icon, { name: props.icon || "page", size: 15, color: "var(--navy)" }), props.kindLabel || "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430"),
        /* @__PURE__ */ h("span", { className: "kms-bitem__title" }, props.title),
        props.excerpt ? /* @__PURE__ */ h("span", { className: "kms-bitem__excerpt" }, renderParts(props.excerpt)) : null,
        props.properties ? /* @__PURE__ */ h("span", { className: "kms-bitem__props" }, props.properties.map(function(p) {
          return /* @__PURE__ */ h("span", { key: p.label }, /* @__PURE__ */ h("span", null, p.label), " ", renderCell(p.value));
        })) : null,
        handles
      );
    }
    if (kind === "image") {
      return /* @__PURE__ */ h("figure", { className: cls, style, ...props.itemProps }, /* @__PURE__ */ h("img", { src: props.src, alt: props.alt || "", draggable: props.readOnly ? void 0 : false }), props.caption ? /* @__PURE__ */ h("figcaption", null, props.caption) : null, handles);
    }
    if (kind === "text")
      return /* @__PURE__ */ h("div", { className: cls, style, ...props.itemProps }, /* @__PURE__ */ h("p", null, props.text), handles);
    if (kind === "shape")
      return /* @__PURE__ */ h(
        "div",
        {
          className: cls,
          style,
          role: "img",
          "aria-label": props.label || props.text || "\u0424\u0438\u0433\u0443\u0440\u0430",
          ...props.itemProps
        },
        props.text ? /* @__PURE__ */ h("span", null, props.text) : null,
        handles
      );
    return /* @__PURE__ */ h("div", { className: cls, style, role: "note", ...props.itemProps }, /* @__PURE__ */ h("p", null, props.text), props.author ? /* @__PURE__ */ h("span", { className: "kms-bitem__author" }, props.author) : null, handles);
  }

  // packages/ui/src/BoardToolbar/index.tsx
  var React40 = __toESM(require_react(), 1);
  var BOARD_TOOLS = [
    { id: "select", icon: "cursor", label: "\u0412\u044B\u0431\u043E\u0440", key: "V" },
    { id: "text", icon: "text", label: "\u0422\u0435\u043A\u0441\u0442", key: "T" },
    { id: "note", icon: "note", label: "\u0417\u0430\u043C\u0435\u0442\u043A\u0430", key: "N" },
    { id: "shape", icon: "shape", label: "\u0424\u0438\u0433\u0443\u0440\u0430", key: "R" },
    { id: "arrow", icon: "arrowRight", label: "\u0421\u0442\u0440\u0435\u043B\u043A\u0430", key: "A" },
    { id: "image", icon: "image", label: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0435", key: "I" },
    { id: "page", icon: "page", label: "\u0421\u0442\u0440\u0430\u043D\u0438\u0446\u0430 \u0438\u043B\u0438 \u0437\u0430\u043F\u0438\u0441\u044C", key: "P" }
  ];
  function PhoneBoardToolbar(props) {
    var [open, setOpen] = React40.useState(!!props.startPanOpen);
    var directions = React40.useId();
    function tool(icon, label, action, extra) {
      return h(
        Button,
        Object.assign(
          {
            variant: "ghost",
            size: "sm",
            icon,
            iconOnly: true,
            ariaLabel: label,
            onClick: action
          },
          extra
        )
      );
    }
    function move(x, y) {
      return function() {
        if (props.onPan) props.onPan(x, y);
      };
    }
    return /* @__PURE__ */ h("div", { className: "kms-boardtools-phone" }, open ? /* @__PURE__ */ h(
      "div",
      {
        id: directions,
        className: "kms-boardtools-phone__directions",
        role: "group",
        "aria-label": "\u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u043E \u0434\u043E\u0441\u043A\u0435"
      },
      tool("chevronUp", "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u0432\u044B\u0448\u0435", move(0, PHONE_CAMERA_STEP), {
        className: "kms-boardtools-phone__up"
      }),
      tool("chevronLeft", "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043B\u0435\u0432\u0435\u0435", move(PHONE_CAMERA_STEP, 0)),
      tool("chevronDown", "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043D\u0438\u0436\u0435", move(0, -PHONE_CAMERA_STEP)),
      tool("chevronRight", "\u041F\u0435\u0440\u0435\u0439\u0442\u0438 \u043F\u0440\u0430\u0432\u0435\u0435", move(-PHONE_CAMERA_STEP, 0))
    ) : null, /* @__PURE__ */ h(
      "div",
      {
        className: "kms-board__zoom kms-board__zoom--phone",
        role: "group",
        "aria-label": "\u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u0438 \u043C\u0430\u0441\u0448\u0442\u0430\u0431"
      },
      tool(
        "move",
        "\u041F\u0435\u0440\u0435\u043C\u0435\u0449\u0435\u043D\u0438\u0435 \u043F\u043E \u0434\u043E\u0441\u043A\u0435",
        function() {
          setOpen(!open);
        },
        { expanded: open, controls: open ? directions : void 0 }
      ),
      tool("minus", "\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C", props.onZoomOut),
      /* @__PURE__ */ h("span", { ref: props.zoomRef, className: "kms-board__zoomvalue" }, props.zoomLabel || "100 %"),
      tool("plus", "\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C", props.onZoomIn),
      tool("fit", "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u044E \u0434\u043E\u0441\u043A\u0443", props.onFit)
    ));
  }
  function BoardToolbar(props) {
    if (props.layout === "phone") return h(PhoneBoardToolbar, props);
    var active = props.active || "select";
    var select = props.onSelect;
    function keyboard(event) {
      if (!select || event.altKey || event.ctrlKey || event.metaKey) return;
      var index = BOARD_TOOLS.findIndex(function(t) {
        return t.id === active;
      });
      var next = -1;
      if (event.key === "ArrowDown") next = (index + 1) % BOARD_TOOLS.length;
      else if (event.key === "ArrowUp") next = (index - 1 + BOARD_TOOLS.length) % BOARD_TOOLS.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = BOARD_TOOLS.length - 1;
      else
        next = BOARD_TOOLS.findIndex(function(t) {
          return t.key === event.key.toUpperCase();
        });
      if (next < 0) return;
      event.preventDefault();
      event.stopPropagation();
      select(BOARD_TOOLS[next].id);
      var buttons = event.currentTarget.querySelectorAll("button");
      buttons[next]?.focus();
    }
    return /* @__PURE__ */ h(
      "div",
      {
        ref: props.toolbarRef,
        role: "toolbar",
        "aria-label": "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B \u0434\u043E\u0441\u043A\u0438",
        "aria-orientation": "vertical",
        className: "kms-boardtools",
        onKeyDown: select ? keyboard : void 0
      },
      BOARD_TOOLS.map(function(t) {
        var on = t.id === active;
        return /* @__PURE__ */ h(
          "button",
          {
            key: t.id,
            type: "button",
            className: "kms-boardtools__tool",
            "aria-pressed": Boolean(on),
            tabIndex: on ? 0 : -1,
            "aria-label": t.label,
            "aria-keyshortcuts": t.key,
            title: t.label + " \xB7 " + t.key,
            onClick: select ? function() {
              select(t.id);
            } : void 0
          },
          /* @__PURE__ */ h(Icon, { name: t.icon, size: 20, strokeWidth: 1.6 })
        );
      })
    );
  }

  // packages/ui/src/BoardCanvas/index.tsx
  var PHONE_CAMERA_MIN = 0.4;
  var PHONE_CAMERA_MAX = 2.5;
  var PHONE_CAMERA_STEP = 80;
  function phoneCameraScale(scale) {
    return Math.max(PHONE_CAMERA_MIN, Math.min(PHONE_CAMERA_MAX, scale));
  }
  function PhoneBoardCanvas(props) {
    var items = props.items || [];
    var storageKey = props.cameraKey ? "kms:preview:board-camera:" + props.cameraKey : "";
    var [initial] = React41.useState(function() {
      var fallback = props.camera || {};
      try {
        var stored = storageKey ? JSON.parse(window.sessionStorage.getItem(storageKey) ?? "null") : null;
        if (stored && [stored.x, stored.y, stored.scale].every(Number.isFinite)) fallback = stored;
      } catch (_) {
      }
      return {
        x: num(fallback.x, 0),
        y: num(fallback.y, 0),
        scale: phoneCameraScale(num(fallback.scale, 1))
      };
    });
    var view = React41.useRef(initial);
    var viewport = React41.useRef(null);
    var surface = React41.useRef(null);
    var zoomText = React41.useRef(null);
    var liveText = React41.useRef(null);
    var points = React41.useRef(/* @__PURE__ */ new Map());
    var gesture = React41.useRef(
      void 0
    );
    var moved = React41.useRef(false);
    function transform(camera) {
      return "translate3d(" + camera.x + "px, " + camera.y + "px, 0) scale(" + camera.scale + ")";
    }
    function scaleLabel(scale) {
      return Math.round(scale * 100) + " %";
    }
    function update(camera, settle) {
      view.current = camera;
      if (surface.current) surface.current.style.transform = transform(camera);
      if (zoomText.current) zoomText.current.textContent = scaleLabel(camera.scale);
      if (!settle) return;
      if (liveText.current) liveText.current.textContent = "\u041C\u0430\u0441\u0448\u0442\u0430\u0431: " + scaleLabel(camera.scale);
      if (storageKey) {
        try {
          window.sessionStorage.setItem(storageKey, JSON.stringify(camera));
        } catch (_) {
        }
      }
    }
    function scaled(camera, scale, from, to) {
      var ratio = scale / camera.scale;
      return {
        x: to.x - (from.x - camera.x) * ratio,
        y: to.y - (from.y - camera.y) * ratio,
        scale
      };
    }
    function zoomBy(factor) {
      if (!viewport.current) return;
      var anchor = { x: viewport.current.clientWidth / 2, y: viewport.current.clientHeight / 2 };
      update(
        scaled(view.current, phoneCameraScale(view.current.scale * factor), anchor, anchor),
        true
      );
    }
    function fit() {
      if (!viewport.current || !surface.current) return;
      var bounds = Array.from(surface.current.children, function(node) {
        return node.getBoundingClientRect();
      });
      if (!bounds.length) return;
      var area = viewport.current;
      var box = area.getBoundingClientRect();
      var camera = view.current;
      var leftEdge = Math.min.apply(
        null,
        bounds.map(function(rect) {
          return rect.left;
        })
      );
      var topEdge = Math.min.apply(
        null,
        bounds.map(function(rect) {
          return rect.top;
        })
      );
      var rightEdge = Math.max.apply(
        null,
        bounds.map(function(rect) {
          return rect.right;
        })
      );
      var bottomEdge = Math.max.apply(
        null,
        bounds.map(function(rect) {
          return rect.bottom;
        })
      );
      function boardPixels(distance) {
        return Math.round(1e3 * distance / camera.scale) / 1e3;
      }
      var left = boardPixels(leftEdge - box.left - camera.x);
      var top = boardPixels(topEdge - box.top - camera.y);
      var width = boardPixels(rightEdge - leftEdge);
      var height = boardPixels(bottomEdge - topEdge);
      var scale = phoneCameraScale(
        Math.min((area.clientWidth - 32) / width, (area.clientHeight - 150) / height, 1)
      );
      update(
        {
          x: (area.clientWidth - width * scale) / 2 - left * scale,
          y: 54 + (Math.max(0, area.clientHeight - 150) - height * scale) / 2 - top * scale,
          scale
        },
        true
      );
    }
    function pan(dx, dy) {
      var current = view.current;
      update({ x: current.x + dx, y: current.y + dy, scale: current.scale }, true);
    }
    function metrics() {
      var pair = Array.from(points.current.values());
      var box = viewport.current.getBoundingClientRect();
      var first = pair[0], second = pair[1] || first;
      return {
        center: { x: (first.x + second.x) / 2 - box.left, y: (first.y + second.y) / 2 - box.top },
        distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y))
      };
    }
    function begin(event) {
      if (event.button !== 0 || points.current.size >= 2) return;
      if (!points.current.size) moved.current = false;
      points.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      gesture.current = { camera: view.current, start: metrics() };
      if (points.current.size === 2) moved.current = true;
      if (event.target instanceof Element) event.target.setPointerCapture(event.pointerId);
    }
    function drag(event) {
      if (!points.current.has(event.pointerId)) return;
      points.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
      var current = metrics(), base = gesture.current;
      if (!base) return;
      var distance = Math.hypot(
        current.center.x - base.start.center.x,
        current.center.y - base.start.center.y
      );
      if (!moved.current && distance < 6) return;
      moved.current = true;
      var scale = points.current.size === 2 ? phoneCameraScale(base.camera.scale * current.distance / base.start.distance) : base.camera.scale;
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
      if (!event.target.matches("a:focus-visible")) return;
      var card = event.target.getBoundingClientRect();
      if (!viewport.current) return;
      var area = viewport.current.getBoundingClientRect();
      var dx = card.left < area.left + 16 ? area.left + 16 - card.left : Math.min(0, area.right - 16 - card.right);
      var dy = card.top < area.top + 54 ? area.top + 54 - card.top : Math.min(0, area.bottom - 80 - card.bottom);
      if (dx || dy) pan(dx, dy);
    }
    function keyboard(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === "ArrowLeft") pan(PHONE_CAMERA_STEP, 0);
      else if (event.key === "ArrowRight") pan(-PHONE_CAMERA_STEP, 0);
      else if (event.key === "ArrowUp") pan(0, PHONE_CAMERA_STEP);
      else if (event.key === "ArrowDown") pan(0, -PHONE_CAMERA_STEP);
      else if (event.key === "+" || event.key === "=") zoomBy(1.25);
      else if (event.key === "-") zoomBy(0.8);
      else if (event.key === "0") fit();
      else return;
      event.preventDefault();
    }
    var hintId = React41.useId();
    return /* @__PURE__ */ h("section", { className: "kms-board kms-board--phone", "aria-label": props.label || "\u0414\u043E\u0441\u043A\u0430" }, /* @__PURE__ */ h(
      "div",
      {
        ref: viewport,
        className: "kms-board__camera",
        "data-board-camera": "",
        tabIndex: items.length ? 0 : void 0,
        "aria-label": "\u041F\u043E\u043B\u043E\u0442\u043D\u043E \u0434\u043E\u0441\u043A\u0438",
        "aria-describedby": hintId,
        onPointerDown: begin,
        onPointerMove: drag,
        onPointerUp: end,
        onPointerCancel: end,
        onLostPointerCapture: end,
        onClickCapture: cancelDragClick,
        onFocus: keepFocusVisible,
        onKeyDown: keyboard,
        onDragStart: function(event) {
          event.preventDefault();
        }
      },
      /* @__PURE__ */ h("p", { id: hintId, className: "kms-vh" }, "\u0421\u0442\u0440\u0435\u043B\u043A\u0438 \u043F\u0435\u0440\u0435\u043C\u0435\u0449\u0430\u044E\u0442 \u0432\u0438\u0434. \u041F\u043B\u044E\u0441 \u0438 \u043C\u0438\u043D\u0443\u0441 \u043C\u0435\u043D\u044F\u044E\u0442 \u043C\u0430\u0441\u0448\u0442\u0430\u0431, 0 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0432\u0441\u044E \u0434\u043E\u0441\u043A\u0443."),
      /* @__PURE__ */ h(
        "div",
        {
          ref: surface,
          className: "kms-board__surface",
          style: { transform: transform(view.current) }
        },
        items.map(function(item, index) {
          return h(BoardItem, Object.assign({ key: index }, item, { readOnly: true }));
        })
      )
    ), /* @__PURE__ */ h("div", { className: "kms-board__phone-mode" }, /* @__PURE__ */ h(
      Button,
      {
        variant: "secondary",
        size: "sm",
        icon: "eye",
        href: props.modeHref,
        hasPopup: props.modeHref ? "dialog" : void 0
      },
      "\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440"
    )), !items.length && props.emptyTitle ? /* @__PURE__ */ h("div", { className: "kms-board__empty" }, /* @__PURE__ */ h(EmptyState, { icon: "board", title: props.emptyTitle, description: props.emptyDescription }, props.children)) : null, items.length ? /* @__PURE__ */ h(
      BoardToolbar,
      {
        layout: "phone",
        startPanOpen: props.startPanOpen,
        onPan: pan,
        onZoomIn: function() {
          zoomBy(1.25);
        },
        onZoomOut: function() {
          zoomBy(0.8);
        },
        onFit: fit,
        zoomRef: zoomText,
        zoomLabel: scaleLabel(view.current.scale)
      }
    ) : null, /* @__PURE__ */ h("span", { ref: liveText, className: "kms-vh", role: "status" }));
  }
  function BoardCanvas(props) {
    if (props.layout === "phone") return h(PhoneBoardCanvas, props);
    var items = props.items || [];
    var camera = props.camera;
    var surface = props.surfaceProps || {};
    return /* @__PURE__ */ h(
      "section",
      {
        className: cx("kms-board", props.viewport && "kms-board--viewport"),
        "aria-label": props.label || "\u0414\u043E\u0441\u043A\u0430",
        style: props.viewport ? void 0 : { height: num(props.height, 720) }
      },
      /* @__PURE__ */ h(
        "div",
        {
          ...surface,
          className: cx("kms-board__surface", surface.className),
          style: Object.assign(
            {},
            camera ? {
              transform: "translate(" + camera.x + "px, " + camera.y + "px) scale(" + camera.scale + ")",
              transformOrigin: "0 0"
            } : null,
            surface.style
          )
        },
        items.map(function(it, i) {
          return h(BoardItem, Object.assign({ key: i }, it, { readOnly: props.readOnly }));
        }),
        props.overlay
      ),
      props.readOnly ? props.viewport ? null : /* @__PURE__ */ h("span", { className: "kms-board__mode" }, /* @__PURE__ */ h(Icon, { name: "eye", size: 15 }), props.modeLabel || "\u0422\u043E\u043B\u044C\u043A\u043E \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440") : /* @__PURE__ */ h(
        BoardToolbar,
        {
          active: props.tool,
          onSelect: props.onToolChange,
          toolbarRef: props.toolbarRef
        }
      ),
      !items.length && props.emptyTitle ? /* @__PURE__ */ h("div", { className: "kms-board__empty" }, /* @__PURE__ */ h(EmptyState, { icon: "board", title: props.emptyTitle, description: props.emptyDescription }, props.children)) : items.length ? props.children : null,
      /* @__PURE__ */ h("div", { className: "kms-board__zoom", role: "group", "aria-label": "\u041C\u0430\u0441\u0448\u0442\u0430\u0431" }, /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "minus",
          iconOnly: true,
          ariaLabel: "\u0423\u043C\u0435\u043D\u044C\u0448\u0438\u0442\u044C",
          onClick: props.onZoomOut
        }
      ), /* @__PURE__ */ h("span", { className: "kms-board__zoomvalue" }, props.zoom || "100 %"), /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "plus",
          iconOnly: true,
          ariaLabel: "\u0423\u0432\u0435\u043B\u0438\u0447\u0438\u0442\u044C",
          onClick: props.onZoomIn
        }
      ), /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "fit",
          iconOnly: true,
          ariaLabel: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u044E \u0434\u043E\u0441\u043A\u0443",
          onClick: props.onFit
        }
      ))
    );
  }

  // packages/ui/src/RollResult/index.tsx
  function RollResult(props) {
    var dice = props.dice || [];
    var mod = num(props.modifier, 0);
    var words = props.expression + ": " + dice.join(", ") + (mod ? (mod > 0 ? ", \u043F\u043B\u044E\u0441 " : ", \u043C\u0438\u043D\u0443\u0441 ") + Math.abs(mod) : "") + ", \u0438\u0442\u043E\u0433\u043E " + props.total;
    return /* @__PURE__ */ h(
      "div",
      {
        className: cx("kms-roll", props.size === "lg" && "kms-roll--lg"),
        role: "group",
        "aria-label": words
      },
      /* @__PURE__ */ h("code", { className: "kms-roll__expr", "aria-hidden": "true" }, props.expression),
      /* @__PURE__ */ h("span", { className: "kms-roll__dice", "aria-hidden": "true" }, dice.map(function(d, i) {
        return /* @__PURE__ */ h("span", { key: i, className: "kms-roll__die" }, d);
      }), mod ? /* @__PURE__ */ h("span", { className: "kms-roll__mod" }, (mod > 0 ? "+ " : "\u2212 ") + Math.abs(mod)) : null),
      /* @__PURE__ */ h("span", { className: "kms-roll__eq", "aria-hidden": "true" }, "="),
      /* @__PURE__ */ h("strong", { className: "kms-roll__total", "aria-hidden": "true" }, props.total)
    );
  }

  // packages/ui/src/ModuleBadge/index.tsx
  function ModuleBadge(props) {
    return /* @__PURE__ */ h("span", { className: "kms-modbadge" }, /* @__PURE__ */ h(Icon, { name: "puzzle", size: 14, strokeWidth: 1.7 }), props.children || "\u041C\u043E\u0434\u0443\u043B\u044C \u041D\u0420\u0418");
  }

  // packages/ui/src/DiceComposer/index.tsx
  var React42 = __toESM(require_react(), 1);
  var QUICK_DICE = ["d4", "d6", "d8", "d10", "d12", "d20", "d100"];
  function DiceComposer(props) {
    var id = React42.useId();
    var input = React42.useRef(null);
    var [expression, setExpression] = React42.useState(props.expression || "");
    var error = props.error;
    React42.useEffect(
      function() {
        if (props.focusRequest) input.current?.focus();
      },
      [props.focusRequest]
    );
    function change(value) {
      setExpression(value);
      if (props.onEdit) props.onEdit();
    }
    return /* @__PURE__ */ h(
      "form",
      {
        className: "kms-ext kms-dicecomposer",
        "aria-labelledby": id + "-l",
        onSubmit: function(event) {
          event.preventDefault();
          if (props.onRoll && !props.onRoll(expression)) input.current?.focus();
        }
      },
      /* @__PURE__ */ h("div", { className: "kms-ext__head" }, /* @__PURE__ */ h(ModuleBadge, null, props.module), /* @__PURE__ */ h("span", { id: id + "-l", className: "kms-ext__title" }, "\u0411\u0440\u043E\u0441\u043E\u043A \u043A\u0443\u0431\u0438\u043A\u043E\u0432"), props.pinned ? /* @__PURE__ */ h("span", { className: "kms-dicecomposer__pinned", title: "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E \u0432 \u0447\u0430\u0442\u0430\u0445 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430" }, /* @__PURE__ */ h(Icon, { name: "pin", size: 13 }), "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u0435\u043D\u043E") : null, props.onClose ? /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0421\u043A\u0440\u044B\u0442\u044C \u0444\u043E\u0440\u043C\u0443 \u0431\u0440\u043E\u0441\u043A\u0430",
          onClick: props.onClose
        }
      ) : null),
      /* @__PURE__ */ h("div", { className: "kms-dicecomposer__row" }, /* @__PURE__ */ h("label", { htmlFor: id, className: "kms-vh" }, "\u0412\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0431\u0440\u043E\u0441\u043A\u0430"), /* @__PURE__ */ h(
        "input",
        {
          id,
          ref: input,
          className: cx("kms-dicecomposer__input", error && "kms-dicecomposer__input--error"),
          value: expression,
          onChange: function(event) {
            change(event.target.value);
          },
          placeholder: "2d20+5",
          "aria-invalid": error ? "true" : void 0,
          "aria-describedby": id + "-h",
          spellCheck: false,
          autoComplete: "off"
        }
      ), /* @__PURE__ */ h(
        Button,
        {
          type: "submit",
          icon: "dice",
          size: "sm",
          unavailable: !!error,
          hint: error ? "\u0418\u0441\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435." : void 0
        },
        "\u0411\u0440\u043E\u0441\u0438\u0442\u044C"
      )),
      /* @__PURE__ */ h("div", { className: "kms-dicecomposer__quick", role: "group", "aria-label": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u043A\u0443\u0431\u0438\u043A" }, QUICK_DICE.map(function(d) {
        return /* @__PURE__ */ h(
          "button",
          {
            key: d,
            type: "button",
            className: "kms-dicecomposer__die",
            "aria-label": "\u0412\u044B\u0431\u0440\u0430\u0442\u044C " + d,
            onClick: function() {
              change("1" + d);
              input.current?.focus();
            }
          },
          d
        );
      })),
      /* @__PURE__ */ h(
        "p",
        {
          id: id + "-h",
          className: cx("kms-dicecomposer__help", error && "kms-dicecomposer__help--error"),
          role: error ? "alert" : void 0
        },
        error ? /* @__PURE__ */ h(Fragment2, null, /* @__PURE__ */ h(Icon, { name: "warning", size: 15 }), renderParts(error)) : "\u0412\u0438\u0434 NdM+K: 1d20, 2d6+3, 4d8\u22121."
      )
    );
  }

  // packages/ui/src/ChatMessage/index.tsx
  function ChatMessage(props) {
    var head = /* @__PURE__ */ h("p", { className: "kms-chatmsg__head" }, /* @__PURE__ */ h(
      Avatar,
      {
        initial: (props.author || "?").charAt(0),
        size: 22,
        tone: props.you ? "amber" : "navy"
      }
    ), /* @__PURE__ */ h("strong", null, props.author), props.you ? /* @__PURE__ */ h("span", { className: "kms-vh" }, " (\u0432\u044B)") : null, /* @__PURE__ */ h("time", null, props.time));
    if (props.kind === "roll") {
      return /* @__PURE__ */ h("li", { className: "kms-chatmsg kms-chatmsg--roll" }, head, /* @__PURE__ */ h("div", { className: "kms-ext kms-ext--message" }, /* @__PURE__ */ h("div", { className: "kms-ext__head" }, /* @__PURE__ */ h(ModuleBadge, null, props.module), /* @__PURE__ */ h("span", { className: "kms-ext__title" }, props.label || "\u0411\u0440\u043E\u0441\u043E\u043A")), /* @__PURE__ */ h(
        RollResult,
        {
          expression: props.expression,
          dice: props.dice,
          modifier: props.modifier,
          total: props.total
        }
      )));
    }
    if (props.kind === "event")
      return /* @__PURE__ */ h("li", { className: "kms-chatmsg kms-chatmsg--event" }, /* @__PURE__ */ h("p", null, typeof props.text === "string" ? props.text : renderParts(props.text), " \xB7 ", /* @__PURE__ */ h("time", null, props.time)));
    return /* @__PURE__ */ h("li", { className: "kms-chatmsg" }, head, /* @__PURE__ */ h("p", { className: "kms-chatmsg__text" }, renderParts(props.text)));
  }

  // packages/ui/src/ChatPanel/index.tsx
  var React43 = __toESM(require_react(), 1);
  var ROLL_ERROR = "\u041D\u0443\u0436\u0435\u043D \u0432\u0438\u0434 NdM+K, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 2d20+5. \u0423\u043A\u0430\u0436\u0438\u0442\u0435 \u043E\u0442 1 \u0434\u043E 100 \u043A\u0443\u0431\u0438\u043A\u043E\u0432, \u043E\u0442 2 \u0434\u043E 1000 \u0433\u0440\u0430\u043D\u0435\u0439 \u0438 \u0446\u0435\u043B\u044B\u0439 \u043C\u043E\u0434\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440.";
  function parseRoll(expression) {
    var match = expression.trim().replace(/−/g, "-").match(/^(\d+)d(\d+)([+-]\d+)?$/i);
    if (!match) return null;
    var count = Number(match[1]);
    var sides = Number(match[2]);
    var modifier = Number(match[3] || 0);
    if (count < 1 || count > 100 || sides < 2 || sides > 1e3 || !Number.isSafeInteger(modifier))
      return null;
    return { expression: match[0], count, sides, modifier };
  }
  function previewRoll(expression) {
    const parsed = parseRoll(expression);
    if (!parsed) return null;
    var dice = Array.from({ length: parsed.count }, function() {
      return 1 + Math.floor(Math.random() * parsed.sides);
    });
    var total = dice.reduce(function(sum, value) {
      return sum + value;
    }, parsed.modifier);
    if (!Number.isSafeInteger(total)) return null;
    return {
      kind: "roll",
      expression: parsed.expression,
      dice,
      modifier: parsed.modifier,
      total
    };
  }
  function ChatPanel(props) {
    var id = React43.useId();
    var dice = props.dice;
    var canRoll = !!dice && !props.readOnly;
    var preferenceKey = props.preferenceKey ? "kms:preview:dice-pin:" + props.preferenceKey : "";
    var [storedPin, setPinned] = React43.useState(function() {
      if (dice && dice.view === "pinned") return true;
      if (!canRoll || !preferenceKey) return false;
      try {
        return window.localStorage.getItem(preferenceKey) === "true";
      } catch (_) {
        return false;
      }
    });
    var pinned = props.pinned !== void 0 && canRoll ? props.pinned : storedPin;
    var [temporary, setTemporary] = React43.useState(!!dice && dice.view === "temporary");
    var [menu, setMenu] = React43.useState(!!(dice && dice.menuOpen));
    var [focusRequest, setFocusRequest] = React43.useState(0);
    var phone = props.layout === "phone";
    var conversationKey = props.conversationKey ? "kms:preview:chat:" + props.conversationKey : "";
    var draftKey = phone && conversationKey ? conversationKey + ":draft" : "";
    var [draft, setDraft] = React43.useState(function() {
      if (props.draft !== void 0) return props.draft;
      try {
        return draftKey ? window.sessionStorage.getItem(draftKey) || "" : "";
      } catch (_) {
        return "";
      }
    });
    var [draftError, setDraftError] = React43.useState(props.draftError || "");
    var [diceError, setDiceError] = React43.useState(dice && dice.error);
    var [rollsOnly, setRollsOnly] = React43.useState(props.filter === "rolls");
    var [posted, setPosted] = React43.useState(function() {
      if (!conversationKey) return [];
      try {
        return JSON.parse(window.sessionStorage.getItem(conversationKey) ?? "null") || [];
      } catch (_) {
        return [];
      }
    });
    var messages = (props.messages || []).concat(posted);
    var menuRef = React43.useRef(null);
    var messageRef = React43.useRef(null);
    var logRef = React43.useRef(null);
    var messageCount = React43.useRef(phone ? -1 : messages.length);
    var visible = canRoll && (pinned || temporary);
    var shown = rollsOnly ? messages.filter(function(m) {
      return m.kind === "roll";
    }) : messages;
    React43.useEffect(
      function() {
        if (messages.length > messageCount.current && logRef.current)
          logRef.current.scrollTop = logRef.current.scrollHeight;
        messageCount.current = messages.length;
      },
      [messages.length]
    );
    React43.useEffect(
      function() {
        if (!draftKey) return;
        try {
          window.sessionStorage.setItem(draftKey, draft);
        } catch (_) {
        }
      },
      [draftKey, draft]
    );
    function openDice() {
      setMenu(false);
      setTemporary(!pinned);
      setFocusRequest(function(request) {
        return request + 1;
      });
    }
    function closeDice() {
      setTemporary(false);
      setDiceError("");
      messageRef.current?.focus();
    }
    function changePin() {
      var next = !pinned;
      setMenu(false);
      setTemporary(false);
      if (props.onPinChange) props.onPinChange(next);
      else setPinned(next);
      if (preferenceKey && !props.onPinChange) {
        try {
          window.localStorage.setItem(preferenceKey, String(next));
        } catch (_) {
        }
      }
      if (next)
        setFocusRequest(function(request) {
          return request + 1;
        });
      else {
        setDiceError("");
        messageRef.current?.focus();
      }
    }
    React43.useEffect(
      function() {
        if (!conversationKey) return;
        try {
          window.sessionStorage.setItem(conversationKey, JSON.stringify(posted));
        } catch (_) {
        }
      },
      [conversationKey, posted]
    );
    function post(message) {
      if (props.onPost) {
        return props.onPost(
          message.kind === "roll" ? { kind: "roll", expression: message.expression || "" } : { kind: "text", text: String(message.text || "") }
        );
      }
      var time = (/* @__PURE__ */ new Date()).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      setPosted(function(previous) {
        return previous.concat(
          Object.assign({ author: props.author || "\u0412\u0438\u043A\u0430", you: true, time }, message)
        );
      });
    }
    function roll(expression, showError) {
      var parsed = parseRoll(expression);
      var result = props.onPost ? parsed && { kind: "roll", expression: parsed.expression } : previewRoll(expression);
      if (!result) {
        showError(ROLL_ERROR);
        return false;
      }
      if (post(result) === false) return false;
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
          messageRef.current?.focus();
          return;
        }
      } else {
        if (post({ kind: "text", text }) === false) return;
        setRollsOnly(false);
      }
      setDraft("");
      setDraftError("");
    }
    function escape(event) {
      if (event.key !== "Escape") return;
      if (menu) {
        setMenu(false);
        menuRef.current?.querySelector("button")?.focus();
      } else if (visible && !pinned) closeDice();
      else return;
      event.stopPropagation();
    }
    return /* @__PURE__ */ h(
      "aside",
      {
        className: cx("kms-chat", props.overlay && "kms-chat--overlay", phone && "kms-chat--phone"),
        "aria-labelledby": id,
        onKeyDown: escape
      },
      /* @__PURE__ */ h("div", { className: "kms-chat__head" }, /* @__PURE__ */ h("div", null, /* @__PURE__ */ h("h2", { id, className: "kms-chat__title" }, props.title || "\u0427\u0430\u0442"), /* @__PURE__ */ h("p", { className: "kms-chat__audience" }, /* @__PURE__ */ h(Icon, { name: props.private ? "lock" : "users", size: 14 }), props.audience || "\u0412\u0441\u0435, \u043A\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u043E\u0441\u043A\u0443")), /* @__PURE__ */ h("div", { className: "kms-chat__actions" }, canRoll ? /* @__PURE__ */ h("div", { className: "kms-chat__options", ref: menuRef }, /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "dots",
          iconOnly: true,
          ariaLabel: "\u041C\u0435\u043D\u044E \u0447\u0430\u0442\u0430",
          controls: menu ? id + "-options" : void 0,
          expanded: menu,
          onClick: function() {
            setMenu(!menu);
          }
        }
      ), menu ? /* @__PURE__ */ h(
        "div",
        {
          id: id + "-options",
          className: "kms-menu kms-chat__menu",
          role: "group",
          "aria-label": "\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u044F \u0432 \u0447\u0430\u0442\u0435"
        },
        /* @__PURE__ */ h(Button, { variant: "ghost", size: "sm", icon: "dice", onClick: openDice }, "\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0440\u043E\u0441\u043E\u043A \u043A\u0443\u0431\u0438\u043A\u043E\u0432", /* @__PURE__ */ h("kbd", null, "/roll")),
        /* @__PURE__ */ h(Button, { variant: "ghost", size: "sm", icon: "pin", onClick: changePin }, pinned ? "\u041E\u0442\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0432 \u0447\u0430\u0442\u0430\u0445 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430" : "\u0417\u0430\u043A\u0440\u0435\u043F\u0438\u0442\u044C \u0432 \u0447\u0430\u0442\u0430\u0445 \u043F\u0440\u043E\u0441\u0442\u0440\u0430\u043D\u0441\u0442\u0432\u0430")
      ) : null) : null, /* @__PURE__ */ h(
        Button,
        {
          variant: "ghost",
          size: "sm",
          icon: "close",
          iconOnly: true,
          ariaLabel: "\u0417\u0430\u043A\u0440\u044B\u0442\u044C \u0447\u0430\u0442",
          href: props.closeHref,
          onClick: props.onClose
        }
      ))),
      dice ? /* @__PURE__ */ h("div", { className: "kms-chat__filter", role: "group", "aria-label": "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432 \u0447\u0430\u0442\u0435" }, /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-pressed": !rollsOnly,
          onClick: function() {
            setRollsOnly(false);
          }
        },
        "\u0412\u0441\u0435 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
      ), /* @__PURE__ */ h(
        "button",
        {
          type: "button",
          "aria-pressed": rollsOnly,
          onClick: function() {
            setRollsOnly(true);
          }
        },
        /* @__PURE__ */ h(Icon, { name: "dice", size: 14 }),
        "\u0422\u043E\u043B\u044C\u043A\u043E \u0431\u0440\u043E\u0441\u043A\u0438"
      )) : null,
      shown.length ? /* @__PURE__ */ h(
        "ol",
        {
          ref: logRef,
          className: "kms-chat__log",
          role: "log",
          "aria-label": rollsOnly ? "\u0411\u0440\u043E\u0441\u043A\u0438" : "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F"
        },
        shown.map(function(m, i) {
          return h(ChatMessage, Object.assign({ key: i }, m));
        })
      ) : /* @__PURE__ */ h("div", { className: "kms-chat__log" }, /* @__PURE__ */ h(
        EmptyState,
        {
          icon: rollsOnly ? "dice" : "chat",
          title: rollsOnly ? "\u0411\u0440\u043E\u0441\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442" : props.emptyTitle || "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0439 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442",
          description: rollsOnly ? void 0 : props.emptyDescription || "\u041D\u0430\u043F\u0438\u0448\u0438\u0442\u0435 \u043F\u0435\u0440\u0432\u044B\u043C. \u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0432\u0438\u0434\u044F\u0442 \u0432\u0441\u0435, \u043A\u0442\u043E \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0434\u043E\u0441\u043A\u0443."
        }
      )),
      /* @__PURE__ */ h("div", { className: "kms-chat__composer" }, visible ? h(
        DiceComposer,
        Object.assign({}, dice, {
          error: diceError,
          pinned,
          focusRequest,
          onClose: pinned ? void 0 : closeDice,
          onEdit: function() {
            setDiceError("");
          },
          onRoll: function(expression) {
            return roll(expression, setDiceError);
          }
        })
      ) : null, props.readOnly ? /* @__PURE__ */ h("p", { className: "kms-note" }, props.readOnlyNote || "\u041F\u0438\u0441\u0430\u0442\u044C \u0432 \u0447\u0430\u0442 \u043C\u043E\u0433\u0443\u0442 \u0443\u0447\u0430\u0441\u0442\u043D\u0438\u043A\u0438 \u0441 \u0434\u043E\u0441\u0442\u0443\u043F\u043E\u043C \u043A \u0434\u043E\u0441\u043A\u0435.") : /* @__PURE__ */ h("form", { className: "kms-chat__write", onSubmit: submitMessage }, /* @__PURE__ */ h("div", { className: "kms-chat__draft" }, /* @__PURE__ */ h("label", { htmlFor: id + "-m", className: "kms-vh" }, "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435"), /* @__PURE__ */ h(
        "textarea",
        {
          id: id + "-m",
          ref: messageRef,
          className: cx("kms-chat__input", draftError && "kms-chat__input--error"),
          rows: 2,
          placeholder: "\u0421\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0432 \u0447\u0430\u0442 \u0434\u043E\u0441\u043A\u0438",
          value: draft,
          "aria-invalid": draftError ? "true" : void 0,
          "aria-describedby": draftError ? id + "-error" : void 0,
          onChange: function(event) {
            setDraft(event.target.value);
            setDraftError("");
          },
          onKeyDown: function(event) {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing)
              submitMessage(event);
          }
        }
      ), draftError ? /* @__PURE__ */ h(
        "p",
        {
          id: id + "-error",
          className: "kms-dicecomposer__help kms-dicecomposer__help--error",
          role: "alert"
        },
        draftError
      ) : null), /* @__PURE__ */ h(Button, { type: "submit", icon: "send", iconOnly: true, ariaLabel: "\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C" })))
    );
  }

  // packages/ui/src/DiceBlock/index.tsx
  var React44 = __toESM(require_react(), 1);
  function DiceBlock(props) {
    var id = React44.useId ? React44.useId() : "kms-dk";
    var phone = props.layout === "phone";
    var key = phone && props.blockKey ? "kms:preview:page-dice:" + props.blockKey : "";
    var [stored] = React44.useState(function() {
      try {
        return key ? JSON.parse(window.sessionStorage.getItem(key) ?? "null") : null;
      } catch (_) {
        return null;
      }
    });
    var [label, setLabel] = React44.useState(!props.error && stored ? stored.label : props.label);
    var [expression, setExpression] = React44.useState(
      !props.error && stored ? stored.expression : props.expression
    );
    var [error, setError] = React44.useState(props.error);
    var [labelError, setLabelError] = React44.useState("");
    var [rolled, setRolled] = React44.useState(stored ? stored.rolled : []);
    var last = rolled[0] || props.last;
    var history = phone ? [...rolled, ...props.history || []].slice(0, 5) : props.history || [];
    function persist(nextLabel, nextExpression, nextRolls) {
      if (!key) return;
      try {
        window.sessionStorage.setItem(
          key,
          JSON.stringify({ label: nextLabel, expression: nextExpression, rolled: nextRolls })
        );
      } catch (_) {
      }
    }
    function expressionError(value) {
      if (parseRoll(value)) return "";
      var sign = value.trim().match(/[+−-]$/);
      return sign ? "\u041F\u043E\u0441\u043B\u0435 \xAB" + sign[0] + "\xBB \u043D\u0443\u0436\u043D\u043E \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1d8+3." : ROLL_ERROR;
    }
    var app = !phone && !!props.onSave;
    React44.useEffect(
      function() {
        if (!app || props.editing) return;
        setLabel(props.label);
        setExpression(props.expression);
        setError(props.error);
        setLabelError("");
      },
      [app, props.editing, props.label, props.expression, props.error]
    );
    function saveInPlace() {
      var invalid = expressionError(expression);
      var missing = label.trim() ? "" : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0431\u043B\u043E\u043A\u0430.";
      setError(invalid);
      setLabelError(missing);
      if (!invalid && !missing && props.onSave)
        props.onSave({ label: label.trim(), expression: expression.trim() });
    }
    function save(event) {
      var invalid = expressionError(expression);
      var missing = label.trim() ? "" : "\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0431\u043B\u043E\u043A\u0430.";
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
      var time = (/* @__PURE__ */ new Date()).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      var entry = Object.assign({ author: props.author || "\u0412\u0438\u043A\u0430", time }, result);
      var next = [entry, ...rolled].slice(0, 5);
      setRolled(next);
      persist(label, expression, next);
    }
    var editActions = phone && props.editing && props.saveHref;
    if (phone && props.onlyIfConfigured && !stored) return null;
    return /* @__PURE__ */ h(
      "section",
      {
        className: cx(
          "kms-diceblock",
          props.editing && "kms-diceblock--editing",
          phone && "kms-diceblock--phone"
        ),
        "aria-labelledby": id
      },
      /* @__PURE__ */ h("div", { className: "kms-ext__head" }, /* @__PURE__ */ h(ModuleBadge, null, props.module), /* @__PURE__ */ h("span", { className: "kms-ext__title" }, "\u0411\u0440\u043E\u0441\u043E\u043A \u043A\u0443\u0431\u0438\u043A\u043E\u0432")),
      props.editing ? /* @__PURE__ */ h("div", { className: "kms-diceblock__fields" }, /* @__PURE__ */ h("h3", { id, className: "kms-vh" }, label), /* @__PURE__ */ h(
        Field,
        {
          label: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435",
          value: label,
          controlled: app || void 0,
          autoFocus: app || void 0,
          error: labelError || void 0,
          onChange: phone || app ? function(event) {
            setLabel(event.target.value);
            if (labelError && event.target.value.trim()) setLabelError("");
          } : void 0
        }
      ), /* @__PURE__ */ h(
        Field,
        {
          label: "\u0412\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435",
          value: expression,
          controlled: app || void 0,
          error,
          hint: error ? void 0 : "\u0412\u0438\u0434 NdM+K, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 1d20+5.",
          onChange: phone || app ? function(event) {
            setExpression(event.target.value);
            if (error || app) setError(expressionError(event.target.value));
          } : void 0
        }
      )) : /* @__PURE__ */ h("div", { className: "kms-diceblock__title" }, /* @__PURE__ */ h("h3", { id }, label), /* @__PURE__ */ h("code", null, expression)),
      app && props.editing ? /* @__PURE__ */ h("div", { className: "kms-diceblock__actions" }, /* @__PURE__ */ h(Button, { icon: "check", onClick: saveInPlace }, "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0431\u043B\u043E\u043A"), /* @__PURE__ */ h(Button, { variant: "secondary", onClick: props.onCancel }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C")) : null,
      editActions ? /* @__PURE__ */ h("div", { className: "kms-diceblock__actions" }, /* @__PURE__ */ h(
        Button,
        {
          icon: "check",
          href: error || labelError ? void 0 : props.saveHref,
          unavailable: !!(error || labelError),
          onClick: error || labelError ? void 0 : save
        },
        "\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u0431\u043B\u043E\u043A"
      ), /* @__PURE__ */ h(Button, { variant: "secondary", href: props.cancelHref }, "\u041E\u0442\u043C\u0435\u043D\u0438\u0442\u044C")) : null,
      /* @__PURE__ */ h("div", { className: "kms-diceblock__roll" }, phone && props.editing ? null : /* @__PURE__ */ h(
        Button,
        {
          icon: "dice",
          unavailable: !!(app ? error : props.error),
          hint: (app ? error : props.error) ? "\u0418\u0441\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435, \u0447\u0442\u043E\u0431\u044B \u0431\u0440\u043E\u0441\u0438\u0442\u044C." : void 0,
          onClick: app ? error || props.editing ? void 0 : props.onRoll : phone && !props.error ? roll : void 0
        },
        "\u0411\u0440\u043E\u0441\u0438\u0442\u044C"
      ), app && props.onEdit && !props.editing ? /* @__PURE__ */ h(Button, { variant: "secondary", icon: "edit", onClick: props.onEdit }, "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0431\u043B\u043E\u043A") : null, phone && props.editHref ? /* @__PURE__ */ h(Button, { variant: "secondary", icon: "edit", href: props.editHref }, "\u0418\u0437\u043C\u0435\u043D\u0438\u0442\u044C \u0431\u043B\u043E\u043A") : null, last ? /* @__PURE__ */ h("div", { className: "kms-diceblock__last", role: phone || app ? "status" : void 0 }, /* @__PURE__ */ h(
        RollResult,
        {
          expression: last.expression || props.expression,
          dice: last.dice,
          modifier: last.modifier,
          total: last.total,
          size: "lg"
        }
      ), /* @__PURE__ */ h("p", { className: "kms-diceblock__meta" }, last.author + " \xB7 " + last.time)) : phone && props.editing ? null : /* @__PURE__ */ h("p", { className: "kms-note" }, (app ? error : props.error) ? "\u0411\u0440\u043E\u0441\u043E\u043A \u0441\u0442\u0430\u043D\u0435\u0442 \u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D, \u043A\u043E\u0433\u0434\u0430 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435 \u0431\u0443\u0434\u0435\u0442 \u0438\u0441\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u043E." : "\u0415\u0449\u0451 \u043D\u0435 \u0431\u0440\u043E\u0441\u0430\u043B\u0438.")),
      history.length ? /* @__PURE__ */ h("div", { className: "kms-diceblock__history" }, /* @__PURE__ */ h("h4", null, "\u0418\u0441\u0442\u043E\u0440\u0438\u044F"), /* @__PURE__ */ h("ol", null, history.map(function(r, i) {
        return /* @__PURE__ */ h("li", { key: i }, /* @__PURE__ */ h("span", null, r.author + " \xB7 " + r.time), /* @__PURE__ */ h("code", null, r.expression), /* @__PURE__ */ h("strong", null, r.total));
      }))) : null
    );
  }

  // <stdin>
  window.Kms = src_exports;
})();
