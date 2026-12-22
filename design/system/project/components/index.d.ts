import type * as React from "react";

export interface RootProps {
  inert?: boolean;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export interface IconProps {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}

export interface ButtonProps {
  ref?: React.Ref<HTMLButtonElement>;
  /** Toggle state, rendered as aria-pressed. */
  pressed?: boolean;
  'aria-label'?: string;
  variant?: 'primary' | 'secondary' | 'danger' | 'text' | 'ghost';
  tone?: 'danger';
  size?: 'sm' | 'lg';
  icon?: string;
  iconOnly?: boolean;
  ariaLabel?: string;
  href?: string;
  target?: '_blank';
  type?: 'button' | 'submit';
  disabled?: boolean;
  hasPopup?: string;
  expanded?: boolean;
  controls?: string;
  tabIndex?: number;
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  hint?: React.ReactNode;
  hintOpen?: boolean;
  unavailable?: boolean;
}

export interface SplitButtonProps {
  children?: React.ReactNode;
  menuLabel?: string;
  href?: string;
  menuHref?: string;
  onMenu?: () => void;
  expanded?: boolean;
  onClick?: () => void;
}

export interface ChipProps {
  active?: boolean;
  icon?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export interface RelationChipProps {
  children: React.ReactNode;
  href?: string | null;
}

export type ChoiceTone = 'neutral' | 'info' | 'danger' | 'success' | 'amber' | 'sand';
export interface ChoiceOption {
  label: string;
  tone?: ChoiceTone;
}
export interface ChoicePickerProps {
  label: string;
  options: ChoiceOption[];
  value: string[];
  multiple?: boolean;
  canCreate?: boolean;
  placeholder?: string;
  autoFocus?: boolean;
  validate?: (label: string) => string | undefined;
  onChange: (value: string[]) => void | Promise<void>;
  onConfigure?: (options: ChoiceOption[]) => void | Promise<void>;
  onDismiss?: () => void;
}

export interface SelectProps {
  tone?: ChoiceTone;
  children: React.ReactNode;
}

export interface AvatarProps {
  initial: string;
  size?: number;
  tone?: 'navy' | 'amber';
}

export interface PersonProps {
  name?: string;
  initial?: string;
  size?: number;
}

export interface WorkspaceHeadingProps {
  headingRef?: React.Ref<HTMLHeadingElement>;
  buttonRef?: React.Ref<HTMLButtonElement>;
  onToggle?: () => void;
  workspace: string;
  prefix?: string;
  displayName?: string;
  changeLabel?: string;
  /** The switcher's menu is open; pass WorkspaceMenu as children. */ expanded?: boolean;
  children?: React.ReactNode;
}

export interface WorkspaceMenuProps {
  onSelect?: (index: number) => void;
  onCreate?: () => void;
  items: { name: string; meta?: string; href?: string; current?: boolean }[];
  focused?: number;
  label?: string;
  createLabel?: string;
  createHref?: string;
  style?: React.CSSProperties;
}

export interface SearchFieldProps {
  value?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onSubmit?: (value: string) => void;
  ref?: React.Ref<HTMLInputElement>;
  layout?: 'phone';
  label?: string;
  placeholder?: string;
  shortcut?: string | false;
  submitLabel?: string;
  defaultValue?: string;
}

export interface SidebarProps {
  onCreate?: () => void;
  className?: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  collapsed?: boolean;
  onToggle?: (collapsed: boolean) => void;
  product?: string;
  createLabel?: string;
  label?: string;
  style?: React.CSSProperties;
}

export interface SidebarFooterProps {
  children: React.ReactNode;
}

export interface NavGroupProps {
  label: string;
  children: React.ReactNode;
}

export interface NavItemProps {
  label: string;
  icon?: string;
  count?: number | string;
  indent?: boolean;
  current?: boolean;
  href?: string;
  as?: 'a' | 'button';
  variant?: 'account';
  initial?: string;
  expanded?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
}

export interface AccountMenuProps {
  name: string;
  email?: string;
  focused?: number;
  docked?: boolean;
  signOutLabel?: string;
  style?: React.CSSProperties;
  /** Application: the items act, ↑ ↓ move between them, and Escape closes the menu. */
  onAccount?: () => void;
  onKms?: () => void;
  onSignOut?: () => void;
  onClose?: () => void;
  autoFocus?: boolean;
}

export interface HomeIntroProps {
  children?: React.ReactNode;
  customizeLabel?: string;
  onCustomize?: () => void;
}

export interface WidgetProps {
  onWidth?: (width: 'half' | 'full') => void;
  onMove?: (direction: number) => void;
  onRemove?: () => void;
  onDropWidget?: (from: string) => void;
  className?: string;
  appearance?: 'inline';
  layout?: 'phone';
  kind: string;
  title?: string;
  subtitle?: React.ReactNode | (string | { text: string; href?: string })[];
  action?: React.ReactNode;
  actionLabel?: string;
  actionHref?: string;
  toolsInHeader?: boolean;
  width?: 'half' | 'full';
  editing?: boolean;
  menuOpen?: boolean;
  first?: boolean;
  last?: boolean;
  id?: string;
  hideHeader?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  bodyStyle?: React.CSSProperties;
}

export interface WidgetActionsMenuProps {
  onWidth?: WidgetProps['onWidth'];
  onMove?: WidgetProps['onMove'];
  style?: React.CSSProperties;
  width?: 'half' | 'full';
  first?: boolean;
  last?: boolean;
  focusChecked?: boolean;
  label?: string;
  id?: string;
}

export interface CallNumberListProps {
  items: { callNumber: string; title: string; kind?: string; meta?: string; href?: string }[];
}

export interface RecordCardProps {
  callNumber: string;
  title: string;
  href?: string;
  properties: { label: string; value: React.ReactNode | object | object[] }[];
}

export type DataTableCell =
  | null
  | string
  | {
      kind:
        'title' | 'relation' | 'select' | 'person' | 'muted' | 'empty' | 'text' | 'rollup' | 'date';
      text?: string;
      tone?: string;
      initial?: string;
      size?: number;
      href?: string | null;
      icon?: string;
      dateTime?: string;
      choices?: ChoiceOption[];
      onOpen?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
      openId?: string;
    };

export interface DataTableProps {
  label?: string;
  layout?: 'phone';
  columns: {
    label: string;
    icon?: string;
    href?: string;
    onOpen?: () => void;
    width?: number;
    onResize?: (width: number) => void;
  }[];
  wrap?: boolean;
  groupLabels?: Record<number, string>;
  rows: DataTableCell[][];
  renderCell?: (row: number, column: number, content: React.ReactNode) => React.ReactNode;
  count?: number;
  newLabel?: string;
  footer?: boolean;
  flush?: boolean;
  minWidth?: number;
  children?: React.ReactNode;
  database?: DatabaseControls;
}

export interface DatabaseControls {
  label: string;
  readOnly?: boolean;
  selectable?: boolean;
  selectedRows?: number[];
  openRow?: number;
  addProperty?: boolean;
  onAddProperty?: () => void;
  onSelectAll?: React.ChangeEventHandler<HTMLInputElement>;
  onSelectRow?: (index: number, selected: boolean) => void;
  search?: string;
  onSearch?: (value: string) => void;
  selection?: {
    clearHref?: string;
    onClear?: () => void;
    actions: { label: string; href?: string; onClick?: () => void }[];
  };
  tabs?: { label: string; href?: string; active?: boolean; onClick?: () => void }[];
  tools?: {
    label: string;
    icon?: string;
    href?: string;
    active?: boolean;
    popup?: boolean;
    onClick?: () => void;
  }[];
  filters?: { label: string; onClick?: () => void }[];
  clearHref?: string;
  onClearFilters?: () => void;
  newLabel?: string;
  newHref?: string;
  menuHref?: string;
  menuOpen?: boolean;
  onNew?: () => void;
  onTemplates?: () => void;
  calculations?: ({ label: string; value: string | number } | null)[];
}

export interface PinnedLinksProps {
  layout?: 'phone';
  items: { title: string; kind?: string; icon?: string; href?: string }[];
  hiddenCount?: number;
}

export interface PagePreviewProps {
  heading?: string;
  more?: string;
  children?: React.ReactNode;
}

export interface EditBarProps {
  layout?: 'phone';
  moreOpen?: boolean;
  id?: string;
  title?: string;
  description?: string;
  canSetDefault?: boolean;
  resetOpen?: boolean;
  doneLabel?: string;
}

export interface StatusLineProps {
  children: React.ReactNode;
  undoLabel?: string;
  onUndo?: () => void;
}

export interface PresetOption {
  value: string;
  title: string;
  description?: string;
  /** The heading in the list. Without it the option is pinned at the top. */
  group?: string;
  /** Added by a module (ADR 0049). */
  module?: boolean;
  href?: string;
}

export interface PresetPickerProps {
  label: string;
  options: PresetOption[];
  value?: string;
  onChange?: (value: string) => void;
  open?: boolean;
  /** `sheet` is the list alone, for a BottomSheet on a phone. */
  layout?: 'sheet';
  /** Opens the list elsewhere, such as a BottomSheet. */
  openHref?: string;
  onOpen?: () => void;
}

export interface ToastProps {
  children: React.ReactNode;
  tone?: 'info' | 'warning';
  actionLabel?: string;
  actionHref?: string;
  onAction?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onClose?: () => void;
  /** False when the page wraps it in its own live region that exists before the message. */
  live?: boolean;
  /** Milliseconds before it closes itself. Without it the message stays until closed. */
  duration?: number;
}

export interface AddWidgetPanelProps {
  items?: { name: string; desc: string; icon: string }[];
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: string;
  tone?: 'error';
  before?: React.ReactNode;
  children?: React.ReactNode;
}

export interface SkeletonProps {
  lines?: number;
  label?: string;
}

export interface ConfirmDialogProps {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: 'danger';
  open?: boolean;
  contained?: boolean;
  placement?: 'center' | 'top';
  modal?: boolean;
  /** Application: Cancel takes focus on open, and Escape cancels. */
  onConfirm?: () => void;
  onCancel?: () => void;
}

export type MarkedText = (string | { mark: string } | { text: string })[];

export interface SearchResultProps {
  title: string;
  type?: string;
  icon?: string;
  service?: string;
  callNumber?: string;
  source?: (string | { text: string; href?: string })[];
  href?: string;
  openLabel?: string;
  externalTab?: boolean;
  houseRule?: boolean;
  expandedText?: string;
  onExpandedChange?: (expanded: boolean) => void;
  labels?: {
    service?: string;
    replaces?: string;
    replacedBy?: (title: string) => string;
    group?: string;
    private?: string;
    references?: string;
    expand?: string;
    collapse?: string;
  };
  excerpt?: MarkedText;
  lang?: string;
  titleLang?: string;
  textLang?: string;
  match?: 'exact' | 'semantic' | 'crossLanguage';
  matchNote?: string;
  replaces?: { text: string; href?: string; openLabel?: string };
  replacedBy?: { text: string; href?: string };
  comments?: { author: string; visibility: 'group' | 'private'; text: MarkedText | string }[];
  references?: { text: string; href?: string }[];
  text?: string;
  expanded?: boolean;
  extraAction?: React.ReactNode;
}

export interface SearchResultsProps {
  items: SearchResultProps[];
  label?: string;
}

export interface SearchSummaryProps {
  layout?: 'phone';
  query: string;
  count: number;
  shown?: number;
  sortLabel?: string;
}

export interface SearchFiltersProps {
  onSelect?: (index: number) => void;
  onClear?: () => void;
  layout?: 'phone';
  items: { label: string; count?: number; active?: boolean; all?: boolean; icon?: string }[];
  tags?: boolean;
  label?: string;
  clearLabel?: string;
}

export interface NoticeProps {
  title: string;
  description?: string;
  tone?: 'info' | 'warning';
  icon?: string;
  children?: React.ReactNode;
  dismissible?: boolean;
  dismissLabel?: string;
  onDismiss?: () => void;
}

export type InlinePart =
  | string
  | { strong: string }
  | { em: string }
  | { page: string; href?: string; icon?: string; missing?: boolean; missingNote?: string }
  | { deleted: string }
  | { link: string; href?: string }
  | { lang: string; text: string };

export interface Audience {
  names: string[];
  more?: number;
  canChange?: boolean;
}

export interface BreadcrumbsProps {
  items: { text: string; href?: string }[];
  label?: string;
}

export interface PageHeaderProps {
  layout?: 'board';
  modeLabel?: string;
  navigationHref?: string;
  navigationOpen?: boolean;
  backHref?: string;
  accessHref?: string;
  breadcrumbs?: { text: string; href?: string }[];
  title?: string;
  placeholder?: string;
  /** Edit the title in place inside the heading. */
  titleEditable?: boolean;
  /** Accessible name of the title field, such as «Название страницы». */
  titleLabel?: string;
  onTitleChange?: (value: string) => void;
  /** Called with the trimmed title on Enter or blur when it changed and is not empty. */
  onTitleCommit?: (value: string) => void;
  meta?: React.ReactNode | (string | { text: string; href?: string })[];
  save?: 'saved' | 'saving' | 'offline';
  access?: boolean;
  accessLabel?: string;
  accessIcon?: string;
  accessOpen?: boolean;
  menu?: boolean;
  houseRule?: { text: string; href?: string; lang?: string };
  actions?: React.ReactNode;
  children?: React.ReactNode;
  onNavigation?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onBack?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
  onAccess?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>;
}

export interface BlockProps {
  kind?: 'p' | 'h2' | 'h3' | 'ul' | 'ol' | 'custom';
  content?: InlinePart[] | string;
  items?: (InlinePart[] | string)[];
  placeholder?: string;
  caret?: boolean;
  editable?: boolean;
  active?: boolean;
  selected?: boolean;
  menuOpen?: boolean;
  restricted?: Audience;
  accessOpen?: boolean;
  popover?: React.ReactNode;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface QuoteSource {
  kind: 'pdf' | 'reference';
  file?: string;
  page?: number | string;
  service?: string;
  title?: string;
  lang?: string;
  href?: string;
}

export interface QuoteBlockProps {
  excerpt: InlinePart[] | string;
  lang?: string;
  source: QuoteSource;
  role?: 'none' | 'replaces';
  editable?: boolean;
  active?: boolean;
  roleMenuOpen?: boolean;
  roleFocus?: 'none' | 'replaces';
  restricted?: Audience;
}

export interface RoleMenuProps {
  layout?: 'phone';
  value?: 'none' | 'replaces';
  focus?: 'none' | 'replaces';
  focusChecked?: boolean;
}

export interface AttachmentProps {
  name: string;
  meta?: string | string[];
  icon?: string;
  href?: string;
  state?: 'ready' | 'uploading' | 'error';
  progress?: number;
  error?: string;
  openLabel?: string;
  onRetry?: () => void;
  onRemove?: () => void;
  editable?: boolean;
  active?: boolean;
}

export interface ChildPagesProps {
  items: { title: string; meta?: string; icon?: string; href?: string }[];
  label?: string;
  editable?: boolean;
  active?: boolean;
}

export interface LinkedViewProps {
  title: string;
  href?: string | null;
  subtitle?: string | (string | { text: string; href?: string })[];
  columns?: DataTableProps['columns'];
  rows?: DataTableProps['rows'];
  count?: number;
  footer?: boolean;
  newLabel?: string;
  minWidth?: number;
  layout?: 'table' | 'cards' | 'phone';
  cards?: RecordCardProps[];
  state?: 'ready' | 'noaccess' | 'empty';
  hiddenFor?: string;
  emptyText?: string;
  editable?: boolean;
  active?: boolean;
}

export interface BacklinksProps {
  items: { title: string; href?: string; icon?: string; context?: string }[];
  title?: string;
  emptyText?: string;
}

export type BlockMenuAction =
  'convert' | 'access' | 'duplicate' | 'copy' | 'link' | 'moveUp' | 'moveDown' | 'delete';

export interface BlockMenuProps {
  onAction?: (action: BlockMenuAction) => void;
  canConvert?: boolean;
  canChangeAudience?: boolean;
  copyBlock?: boolean;
  layout?: 'phone';
  label?: string;
  focusAccess?: boolean;
  first?: boolean;
  last?: boolean;
}

export interface InsertMenuProps {
  layout?: 'phone';
  query?: string;
  focused?: number;
  recordCards?: boolean;
  /** Adds the TTRPG module's blocks in their own group (ADR 0050). */ moduleBlocks?: boolean;
  diceHref?: string;
}

export interface AccessMember {
  name: string;
  initial?: string;
  you?: boolean;
  level: string;
  hint?: string;
  fixed?: boolean;
}

export interface AccessPanelProps {
  layout?: 'phone' | 'inline';
  closeHref?: string;
  title?: string;
  inherited?: string;
  members?: AccessMember[];
  general?: { label: string; hint?: string; level: string };
  footer?: string;
  addLabel?: string;
  addPlaceholder?: string;
  readOnly?: boolean;
  modal?: boolean;
  /** Interactive levels: each changeable level becomes a select. `index` is the member row, or 'general'. */
  onLevelChange?: (index: number | 'general', level: string) => void;
  /** The levels offered in the selects. Defaults to «Может редактировать», «Может читать», «Нет доступа». */
  levels?: string[];
  /** The levels offered for the general row. Defaults to `levels`. */
  generalLevels?: string[];
  /** Adds a member by name from the add field. */
  onAdd?: (name: string) => void;
  /** Names a member can be added from, offered as suggestions. */
  addOptions?: string[];
  onClose?: () => void;
  headingRef?: React.Ref<HTMLHeadingElement>;
  style?: React.CSSProperties;
}

export interface BlockAccessPopoverProps {
  layout?: 'phone';
  restricted?: boolean;
  members?: {
    name: string;
    you?: boolean;
    youNote?: string;
    checked?: boolean;
    noAccess?: boolean;
  }[];
  note?: string;
  style?: React.CSSProperties;
}

export interface MobileBarAction {
  icon?: string;
  label: string;
  text?: boolean;
  pressed?: boolean;
  popup?: boolean;
  href?: string;
  expanded?: boolean;
}

export interface MobileBarProps {
  workspace?: string;
  drawerHref?: string;
  titleHeading?: boolean;
  switcher?: boolean;
  switcherOpen?: boolean;
  search?: boolean;
  drawerOpen?: boolean;
  title?: string;
  subtitle?: string;
  back?: boolean;
  backLabel?: string;
  backHref?: string;
  backIcon?: string;
  actions?: MobileBarAction[];
  more?: boolean;
  moreLabel?: string;
  moreOpen?: boolean;
  light?: boolean;
}

export interface MobileDrawerProps {
  product?: string;
  label?: string;
  createLabel?: string;
  create?: boolean;
  closeHref?: string;
  modal?: boolean;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  contained?: boolean;
  children?: React.ReactNode;
}

export interface BottomSheetProps {
  title?: string;
  label?: string;
  description?: InlinePart[] | string;
  role?: 'dialog' | 'alertdialog' | 'presentation';
  modal?: boolean;
  scrim?: boolean;
  contained?: boolean;
  full?: boolean;
  flush?: boolean;
  closable?: boolean;
  closeLabel?: string;
  backLabel?: string;
  backHref?: string;
  closeHref?: string;
  actions?: React.ReactNode;
  stackActions?: boolean;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface SheetActionsProps {
  stack?: boolean;
  children?: React.ReactNode;
}

export interface SheetMenuItem {
  href?: string;
  label?: string;
  hint?: string;
  icon?: string;
  meta?: string;
  heading?: string;
  checked?: boolean;
  chevron?: boolean;
  danger?: boolean;
  unavailable?: boolean;
  separator?: boolean;
}

export interface SheetMenuProps {
  label?: string;
  items: SheetMenuItem[];
}

export interface KeyboardBarProps {
  label?: string;
  items?: { icon: string; label: string; pressed?: boolean; popup?: boolean }[];
  doneLabel?: string;
  keyboard?: boolean;
  contained?: boolean;
}

// Sign-in, file library, and audio processing (screens 13, 5, 10).
export interface GoogleButtonProps {
  buttonRef?: React.Ref<HTMLButtonElement>;
  state?: 'idle' | 'pending';
  disabled?: boolean;
  children?: React.ReactNode;
  pendingLabel?: string;
  onClick?: () => void;
}

export interface AuthCardProps {
  onSwitchAccount?: () => void;
  title: string;
  description?: InlinePart[] | string;
  icon?: string;
  tone?: 'default' | 'warning';
  details?: { label: string; value: string; person?: boolean }[];
  account?: { name: string; email?: string; switchLabel?: string | false };
  notice?: React.ReactNode;
  foot?: InlinePart[] | string;
  brand?: boolean;
  after?: React.ReactNode;
  children?: React.ReactNode;
}

export interface WorkspaceListProps {
  items?: { name: string; meta?: string; href?: string }[];
  title?: string;
  emptyText?: string;
  create?: boolean;
  createLabel?: string;
}

export interface FileStateProps {
  state:
    | 'done'
    | 'textLayer'
    | 'progress'
    | 'queued'
    | 'error'
    | 'none'
    | 'transcribed'
    | 'transcribing'
    | 'waiting'
    | 'notStarted'
    | 'audioError';
  progress?: number;
  text?: string;
}

export interface FileAccessProps {
  label: string;
  restricted?: boolean;
  description?: string;
}

export interface FileRow {
  name: string;
  kind?: string;
  icon?: string;
  href?: string;
  state?: FileStateProps;
  access?: FileAccessProps;
  links?: { text: string; href?: string }[];
  size?: string;
  updated?: string;
  selected?: boolean;
}

export interface FileTableProps {
  layout?: 'phone';
  rows: FileRow[];
  compact?: boolean;
  caption?: string;
  count?: number;
  footer?: string | false;
}

export interface FilePeekProps {
  headingRef?: React.Ref<HTMLHeadingElement>;
  onClose?: () => void;
  onDownload?: () => void;
  onLink?: () => void;
  linkContent?: React.ReactNode;
  onAccess?: () => void;
  accessContent?: React.ReactNode;
  layout?: 'phone';
  name: string;
  menuHref?: string;
  accessHref?: string;
  linkHref?: string;
  icon?: string;
  meta?: string | string[];
  href?: string;
  canOpen?: boolean;
  openLabel?: string;
  canEdit?: boolean;
  text?: {
    state: FileStateProps['state'];
    progress?: number;
    label?: string;
    title?: string;
    description?: InlinePart[] | string;
    actions?: React.ReactNode;
    buttons?: {
      label: string;
      href?: string;
      icon?: string;
      variant?: 'primary' | 'secondary' | 'text';
    }[];
  };
  links?: { text: string; href?: string; icon?: string; context?: string }[];
  linksEmpty?: string;
  access?: FileAccessProps;
  accessOpen?: boolean;
  accessEditor?: AccessPanelProps;
  /** False hides «Изменить доступ» for a member who may link but not change access. */
  canChangeAccess?: boolean;
  /** Opens the file menu from «…». */
  onMenu?: () => void;
  menuOpen?: boolean;
  menuContent?: React.ReactNode;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface DropzoneProps {
  active?: boolean;
  title?: string;
  hint?: string;
  style?: React.CSSProperties;
}

export interface UploadQueueProps {
  onClose?: () => void;
  onItemAction?: (index: number) => void;
  title?: string;
  closeHref?: string;
  items: {
    name: string;
    icon?: string;
    state: 'uploading' | 'done' | 'error';
    progress?: number;
    meta?: string;
    error?: string;
    actionLabel?: string;
  }[];
  style?: React.CSSProperties;
}

export interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: InlinePart[] | string;
  actions?: React.ReactNode;
  modal?: boolean;
  scrim?: boolean;
  placement?: 'center' | 'top';
  contained?: boolean;
  closable?: boolean;
  width?: number;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface DeviceStatusProps {
  status: 'online' | 'busy' | 'offline';
  children?: React.ReactNode;
}

export interface ModeOption {
  value: string;
  title: string;
  description?: string;
  icon?: string;
  status?: { status: 'online' | 'busy' | 'offline'; text: string };
  disabled?: boolean;
  reason?: InlinePart[] | string;
  action?: React.ReactNode;
  actionLabel?: string;
  actionIcon?: string;
}

export interface ModeChoiceProps {
  onChange?: (value: string) => void;
  options: ModeOption[];
  value?: string;
  legend?: string;
}

export interface PairingCodeProps {
  onCopy?: () => void;
  onRenew?: () => void;
  renewRef?: React.Ref<HTMLButtonElement>;
  code?: string;
  copied?: boolean;
  state?: 'waiting' | 'expired' | 'paired';
  expiry?: string;
  device?: string;
  steps?: (InlinePart[] | string)[];
  waitingText?: string;
  pairedNote?: string;
}

export interface HelperWindowProps {
  title?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface CodeFieldProps {
  label?: string;
  value?: string;
  placeholder?: string;
  hint?: InlinePart[] | string;
  error?: InlinePart[] | string;
  submitLabel?: string;
}

export interface DeviceListProps {
  label?: string;
  items: {
    name: string;
    status: 'online' | 'busy' | 'offline';
    statusText: string;
    meta?: string;
    current?: boolean;
    onDisconnect?: () => void;
  }[];
}

export interface JobProgressProps {
  route?: 'local' | 'server';
  device?: string;
  stage?: 'queued' | 'waiting' | 'uploading' | 'recognizing' | 'transferring' | 'done' | 'error';
  failedStep?: number;
  progress?: number;
  started?: string;
  title: string;
  description?: InlinePart[] | string;
  children?: React.ReactNode;
}

export interface PagePickerProps {
  inputRef?: React.Ref<HTMLInputElement>;
  onQueryChange?: (query: string) => void;
  onFocusOption?: (index: number) => void;
  onSelect?: (index: number) => void;
  layout?: 'phone';
  label?: string;
  resultsLabel?: string;
  query?: string;
  placeholder?: string;
  focused?: number;
  items: {
    title: string;
    path?: string;
    icon?: string;
    disabled?: boolean;
    note?: string;
    href?: string;
  }[];
  emptyText?: string;
  note?: string;
  style?: React.CSSProperties;
}

// ---- Forms, import, PDF viewer, transcript (ADR 0036) ----
export type FieldOption = string | { value: string; label: string };

export interface FieldProps {
  /** Keep the input value in sync with value. Existing artboards use the initial value. */
  controlled?: boolean;
  ref?: React.Ref<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>;
  label: string;
  kind?: 'text' | 'number' | 'password' | 'email' | 'search' | 'select' | 'textarea' | 'file';
  autoComplete?: string;
  autoFocus?: boolean;
  buttonLabel?: string;
  accept?: string;
  multiple?: boolean;
  onChange?: React.ChangeEventHandler<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>;
  value?: string | number;
  options?: FieldOption[];
  hint?: InlinePart[] | string;
  error?: InlinePart[] | string;
  hideLabel?: boolean;
  inline?: boolean;
  suffix?: string;
  width?: number | string;
  rows?: number;
  min?: number;
  max?: number;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
}

export interface AudienceOption {
  value: string;
  title: string;
  description: string;
}

export interface AudienceChoiceProps {
  value?: 'private' | 'group' | string;
  legend?: string;
  options?: AudienceOption[];
}

export interface StepperProps {
  steps: string[];
  current?: number;
  label?: string;
}

export interface SkippedItem {
  item: string;
  reason: string;
}

export interface MappingRow {
  field: string;
  type: string;
  value: string;
  options?: FieldOption[];
  hint?: string;
}

export interface FieldMappingProps {
  databases: { name: string; meta?: string; rows: MappingRow[] }[];
  skipped?: SkippedItem[];
  skippedTitle?: string;
  skippedDescription?: string;
  /** Called when a property is chosen. Without it, the selects keep their initial values, as on the artboards. */
  onChange?: (databaseIndex: number, rowIndex: number, value: string) => void;
}

export interface ImportReportProps {
  summary: string;
  checksTitle?: string;
  checks: { label: string; description?: string; link: string; href?: string; icon?: string }[];
  skipped?: SkippedItem[];
  skippedTitle?: string;
}

export interface TaskProgressProps {
  title: string;
  description?: InlinePart[] | string;
  progress?: number;
  label?: string;
  children?: React.ReactNode;
}

export interface PdfTocItem {
  text: string;
  page?: number | string;
  href?: string;
  lang?: string;
  current?: boolean;
  collapsed?: boolean;
  children?: PdfTocItem[];
}

export interface PdfViewerProps {
  layout?: 'phone';
  fragmentHref?: string;
  contentsOnly?: boolean;
  previousHref?: string;
  nextHref?: string;
  tocHref?: string;
  modeHref?: string;
  page: number;
  pages: number;
  source?: string;
  sourceLang?: string;
  heading?: string;
  lang?: string;
  before?: InlinePart[] | string;
  passage?: InlinePart[] | string;
  plain?: boolean;
  after?: InlinePart[] | string;
  next?: React.ReactNode;
  mode?: 'text' | 'region';
  paper?: 'a4';
  zoom?: string;
  toc?: PdfTocItem[];
  tocCount?: number;
  tocMode?: 'hidden' | 'overlay' | 'pinned';
  tocOpen?: boolean;
  children?: React.ReactNode;
}

export interface FragmentComment {
  author: string;
  audience: 'private' | 'group';
  text: InlinePart[] | string;
  link?: { text: string; href?: string };
}

export interface FragmentActionsProps {
  commentHref?: string;
  copyHref?: string;
  adjustHref?: string;
  regionHint?: string;
  kind?: 'text' | 'region';
  copied?: boolean;
  copiedHint?: string;
  composing?: boolean;
  comments?: FragmentComment[];
  children?: React.ReactNode;
}

export interface AudioPlayerProps {
  onToggle?: () => void;
  onSeek?: (percent: number) => void;
  title?: string;
  position?: string;
  duration?: string;
  value?: number;
  playing?: boolean;
  local?: boolean;
  device?: string;
  note?: string;
}

export interface TranscriptRow {
  time: string;
  seekHref?: string;
  editHref?: string;
  speaker: string;
  text: string;
  found?: boolean;
  current?: boolean;
}

export interface TranscriptTableProps {
  onSeek?: (index: number) => void;
  onEdit?: (index: number) => void;
  onChange?: (text: string) => void;
  onSave?: () => void;
  onCancel?: () => void;
  layout?: 'phone';
  rows: TranscriptRow[];
  seek?: boolean;
  caption?: string;
  editing?: {
    index: number;
    saving?: boolean;
    saveHref?: string;
    cancelHref?: string;
    value?: string;
    error?: InlinePart[] | string;
  };
}

export interface RecapDraftProps {
  onText?: (text: string) => void;
  onParent?: (parent: string) => void;
  onAccess?: (access: string) => void;
  onSave?: () => void;
  onBack?: () => void;
  onDelete?: () => void;
  saving?: boolean;
  title: string;
  saveHref?: string;
  saveByParent?: Record<string, string>;
  backHref?: string;
  deleteHref?: string;
  source?: InlinePart[] | string;
  text?: string;
  rows?: number;
  parent?: string;
  parents: FieldOption[];
  parentHint?: InlinePart[] | string;
  access?: string;
  accessOptions: FieldOption[];
  accessHint?: string;
  note?: InlinePart[] | string;
}

export interface SettingsPhoneForm {
  key: string;
  prefill?: boolean;
  submitHref: string;
  cancelHref: string;
  submitLabel: string;
  icon?: string;
  fields: (FieldProps & { id: string; required?: boolean })[];
}

export interface SettingsWindowProps {
  layout?: 'phone';
  form?: SettingsPhoneForm;
  clearPreview?: string;
  title?: string;
  sections: {
    label?: string;
    items: { id: string; label: string; href?: string; icon?: string }[];
  }[];
  active?: string;
  sectionLabel?: string;
  modal?: boolean;
  scrim?: boolean;
  placement?: 'center' | 'top';
  background?: boolean;
  children?: React.ReactNode;
  /** Application: the sections switch in place and the window closes from its button or Escape. */
  onNavigate?: (id: string) => void;
  onClose?: () => void;
  sectionRef?: React.Ref<HTMLElement>;
}

export interface SettingRowProps {
  label: string;
  preview?: { key: string; field: string; labels?: Record<string, string> };
  description?: string | InlinePart[];
  lang?: string;
  children?: React.ReactNode;
}

export interface MemberListProps {
  label: string;
  invitePreview?: { key: string; cancelHref: string };
  readOnly?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  items: {
    name: string;
    meta?: string;
    role?: string;
    you?: boolean;
    pending?: boolean;
    actionLabel?: string;
    actionHref?: string;
    danger?: boolean;
    onAction?: () => void;
  }[];
}

export interface AiTaskModel {
  justOpened?: boolean;
  task: 'speech' | 'text' | 'search';
  value?: string;
  options?: FieldOption[];
  manual?: boolean;
  unsupported?: boolean;
  note?: string;
}

/** The account's AI connection (ADR 0045). The form states keep what was typed. */
export interface AiConnectionProps {
  layout?: 'phone';
  disconnectDescription?: string;
  presets?: Record<string, AiTaskModel[]>;
  recoveryTask?: AiTaskModel['task'];
  successHref?: string;
  successLabel?: string;
  returnDescription?: string;
  state: 'empty' | 'checking' | 'connected' | 'invalid' | 'unreachable';
  provider?: 'openai' | 'anthropic' | 'google' | 'compatible';
  address?: string;
  value?: string;
  suffix?: string;
  error?: string;
  models?: AiTaskModel[];
  readOnly?: boolean;
  editHref?: string;
  removeHref?: string;
  cancelHref?: string;
  onCheck?: () => void;
  onEdit?: () => void;
  onRemove?: () => void;
  onCancel?: () => void;
  /** Desktop application: controlled provider, address and key, and model changes per task. */
  onChange?: (values: {
    provider: 'openai' | 'anthropic' | 'google' | 'compatible';
    address: string;
    key: string;
  }) => void;
  onModelChange?: (task: AiTaskModel['task'], value: string, manual: boolean) => void;
}

export interface SourceVersionListProps {
  moduleForm?: Pick<SettingsPhoneForm, 'key' | 'submitHref' | 'cancelHref'>;
  readOnly?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  onVersionChange?: (title: string, version: string) => void;
  items: {
    title: string;
    lang?: string;
    description?: string;
    version: string;
    versions: string[];
  }[];
}

export interface DatabaseFilterCondition {
  property: string;
  properties: FieldOption[];
  operator: string;
  operators: FieldOption[];
  value: string;
  values?: FieldOption[];
  onRemove?: () => void;
  onProperty?: (value: string) => void;
  onOperator?: (value: string) => void;
  onValue?: (value: string) => void;
}

export interface DatabaseFilterGroup {
  operator: 'И' | 'ИЛИ';
  conditions: (DatabaseFilterCondition | DatabaseFilterGroup)[];
  onAdd?: () => void;
  onAddGroup?: () => void;
  onOperator?: (value: 'И' | 'ИЛИ') => void;
  onRemove?: () => void;
}

export interface FilterBuilderProps {
  layout?: 'phone';
  group: DatabaseFilterGroup;
  applyHref?: string;
  cancelHref?: string;
  onApply?: () => void;
  onCancel?: () => void;
}

export interface PropertyMenuProps {
  layout?: 'phone';
  title: string;
  type?: string;
  items: {
    label: string;
    icon?: string;
    href?: string;
    unavailable?: boolean;
    hint?: string;
    onClick?: () => void;
  }[];
}

export interface PropertyValueEditor {
  label?: string;
  searchLabel?: string;
  query?: string;
  options: { label: string; tone?: string; selected?: boolean }[];
}

export interface PropertyListProps {
  layout?: 'phone';
  label?: string;
  editable?: boolean;
  hideAdd?: boolean;
  addHref?: string;
  onAdd?: () => void;
  items: {
    label: string;
    icon?: string;
    value?: DataTableCell | DataTableCell[];
    visibility?: 'always' | 'whenFilled' | 'hidden';
    locked?: boolean;
    editHref?: string;
    onEdit?: () => void;
    editor?: React.ReactNode;
    editing?: PropertyValueEditor;
  }[];
}

/** `layout="split"` is the half-screen editable record page with a resize separator (ADR 0046). `width` is a percentage of the window, 30 to 70. */
export interface RecordPeekProps {
  title: string;
  /** Edit the title in place inside the heading. */
  titleEditable?: boolean;
  /** Accessible name of the title field, such as «Название страницы». */
  titleLabel?: string;
  onTitleChange?: (value: string) => void;
  /** Called with the trimmed title on Enter or blur when it changed and is not empty. */
  onTitleCommit?: (value: string) => void;
  icon?: string;
  layout?: 'card' | 'split';
  width?: number;
  resizing?: boolean;
  save?: 'saving' | 'saved' | 'offline';
  breadcrumbs?: { text: string; href?: string }[];
  headerStart?: React.ReactNode;
  expandHref?: string;
  closeHref?: string;
  onExpand?: () => void;
  onClose?: () => void;
  titleRef?: React.Ref<HTMLHeadingElement>;
  expanded?: boolean;
  onResizeKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
  onResizePointerDown?: React.PointerEventHandler<HTMLDivElement>;
  onResizePointerMove?: React.PointerEventHandler<HTMLDivElement>;
  onResizePointerUp?: React.PointerEventHandler<HTMLDivElement>;
  children?: React.ReactNode;
}

export interface TemplateMenuProps {
  layout?: 'phone';
  blankHref?: string;
  onBlank?: () => void;
  onCreateTemplate?: () => void;
  editHref?: string;
  readOnly?: boolean;
  createTemplateHref?: string;
  items: {
    name: string;
    createHref?: string;
    editHref?: string;
    onCreate?: () => void;
    onEdit?: () => void;
  }[];
}

/** Screen 9 (ADR 0048–0050). */
export interface BoardItemProps {
  readOnly?: boolean;
  kind: 'note' | 'text' | 'shape' | 'arrow' | 'image' | 'page' | 'hidden';
  x: number;
  y: number;
  w?: number;
  h?: number;
  x2?: number;
  y2?: number;
  tone?: 'amber' | 'sky' | 'moss';
  shape?: 'rect' | 'ellipse';
  text?: string;
  author?: string;
  title?: string;
  kindLabel?: string;
  icon?: string;
  excerpt?: InlinePart[] | string;
  properties?: { label: string; value: DataTableCell }[];
  href?: string;
  src?: string;
  alt?: string;
  caption?: string;
  label?: string;
  selected?: boolean;
  /** Attributes and handlers for the item's root element, for an editable board in the application. */
  itemProps?: React.HTMLAttributes<HTMLElement> & { [data: `data-${string}`]: string | undefined };
}

export interface BoardToolbarProps {
  layout?: 'phone';
  startPanOpen?: boolean;
  zoomRef?: React.Ref<HTMLSpanElement>;
  zoomLabel?: string;
  onPan?: (x: number, y: number) => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onFit?: () => void;
  active?: 'select' | 'text' | 'note' | 'shape' | 'arrow' | 'image' | 'page';
  /** Desktop: makes the tools selectable. ↑ and ↓ move between them within one tab stop. */
  onSelect?: (tool: NonNullable<BoardToolbarProps['active']>) => void;
  toolbarRef?: React.Ref<HTMLDivElement>;
}

export interface BoardCanvasProps {
  layout?: 'phone';
  camera?: { x: number; y: number; scale: number };
  cameraKey?: string;
  startPanOpen?: boolean;
  modeHref?: string;
  viewport?: boolean;
  items?: BoardItemProps[];
  label?: string;
  height?: number;
  tool?: BoardToolbarProps['active'];
  readOnly?: boolean;
  modeLabel?: string;
  zoom?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  children?: React.ReactNode;
  /** Desktop: the application drives the camera, tools, zoom and item handlers. */
  onToolChange?: BoardToolbarProps['onSelect'];
  toolbarRef?: React.Ref<HTMLDivElement>;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onFit?: () => void;
  surfaceProps?: React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> };
  overlay?: React.ReactNode;
}

export interface RollResultProps {
  expression: string;
  dice: number[];
  modifier?: number;
  total: number;
  size?: 'md' | 'lg';
}

export interface ModuleBadgeProps {
  children?: React.ReactNode;
}

export interface DiceComposerProps {
  pinned?: boolean;
  focusRequest?: number;
  onEdit?: () => void;
  onClose?: () => void;
  onRoll?: (expression: string) => boolean;
  expression?: string;
  error?: InlinePart[] | string;
  module?: string;
}

export interface ChatMessageProps {
  kind?: 'text' | 'roll' | 'event';
  author?: string;
  time: string;
  you?: boolean;
  text?: InlinePart[] | string;
  module?: string;
  label?: string;
  expression?: string;
  dice?: number[];
  modifier?: number;
  total?: number;
}

export interface ChatPanelProps {
  layout?: 'phone';
  title?: string;
  audience?: string;
  private?: boolean;
  messages?: ChatMessageProps[];
  filter?: 'all' | 'rolls';
  closeHref?: string;
  overlay?: boolean;
  author?: string;
  preferenceKey?: string;
  conversationKey?: string;
  dice?: Pick<DiceComposerProps, 'expression' | 'module' | 'error'> & {
    view?: 'temporary' | 'pinned';
    menuOpen?: boolean;
  };
  draft?: string;
  draftError?: string;
  readOnly?: boolean;
  readOnlyNote?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  /** Application: the server posts and rolls. Returning false keeps the draft. */
  onPost?: (
    post: { kind: 'text'; text: string } | { kind: 'roll'; expression: string },
  ) => boolean | void;
  onClose?: () => void;
  /** Application: the member's pin preference, kept by the server (S09-B10). */
  pinned?: boolean;
  onPinChange?: (pinned: boolean) => void;
}

export interface DiceBlockProps {
  layout?: 'phone';
  editHref?: string;
  saveHref?: string;
  cancelHref?: string;
  blockKey?: string;
  onlyIfConfigured?: boolean;
  author?: string;
  label: string;
  expression: string;
  editing?: boolean;
  error?: InlinePart[] | string;
  module?: string;
  last?: {
    dice: number[];
    modifier?: number;
    total: number;
    author: string;
    time: string;
    expression?: string;
  };
  history?: { author: string; time: string; expression: string; total: number }[];
  /** Desktop application: rolling, editing in place and saving go through the server. */
  onRoll?: () => void;
  onEdit?: () => void;
  onSave?: (block: { label: string; expression: string }) => void;
  onCancel?: () => void;
}

export declare function Root(props: RootProps): React.JSX.Element;

export declare function Icon(props: IconProps): import("react").JSX.Element;

export declare function Button(props: ButtonProps): React.JSX.Element;

export declare function SplitButton(props: SplitButtonProps): import("react").JSX.Element;

export declare function Chip(props: ChipProps): import("react").JSX.Element;

export declare function RelationChip(props: RelationChipProps): import("react").JSX.Element;

export declare function ChoicePicker({ label, options, value, multiple, onChange, onConfigure, onDismiss, canCreate, placeholder, autoFocus, validate, }: ChoicePickerProps): React.JSX.Element;

export declare function Select(props: SelectProps): import("react").JSX.Element;

export declare function Avatar(props: AvatarProps): import("react").JSX.Element;

export declare function Person(props: PersonProps): import("react").JSX.Element;

export declare function WorkspaceHeading(props: WorkspaceHeadingProps): import("react").JSX.Element;

export declare function WorkspaceMenu(props: WorkspaceMenuProps): import("react").JSX.Element;

export declare function SearchField(props: SearchFieldProps): React.JSX.Element;

export declare function Sidebar(props: SidebarProps): React.JSX.Element;

export declare function SidebarFooter(props: SidebarFooterProps): import("react").JSX.Element;

export declare function NavGroup(props: NavGroupProps): import("react").JSX.Element;

export declare function NavItem(props: NavItemProps): import("react").JSX.Element;

export declare function AccountMenu(props: AccountMenuProps): React.JSX.Element;

export declare function HomeIntro(props: HomeIntroProps): import("react").JSX.Element;

export declare function Widget(props: WidgetProps): React.JSX.Element;

export declare function WidgetActionsMenu(props: WidgetActionsMenuProps): React.JSX.Element;

export declare function CallNumberList(props: CallNumberListProps): import("react").JSX.Element;

export declare function RecordCard(props: RecordCardProps): import("react").JSX.Element;

export declare function DataTable(props: DataTableProps): import("react").JSX.Element;

export declare function PinnedLinks(props: PinnedLinksProps): import("react").JSX.Element;

export declare function PagePreview(props: PagePreviewProps): import("react").JSX.Element;

export declare function EditBar(props: EditBarProps): import("react").JSX.Element;

export declare function StatusLine(props: StatusLineProps): import("react").JSX.Element;

export declare function Toast(props: ToastProps): React.JSX.Element;

export declare function PresetPicker(props: PresetPickerProps): React.JSX.Element;

export declare function AddWidgetPanel(props: AddWidgetPanelProps): React.JSX.Element;

export declare function EmptyState(props: EmptyStateProps): import("react").JSX.Element;

export declare function Skeleton(props: SkeletonProps): import("react").JSX.Element;

export declare function ConfirmDialog(props: ConfirmDialogProps): React.JSX.Element | null;

export declare function SearchSummary(props: SearchSummaryProps): import("react").JSX.Element;

export declare function SearchFilters(props: SearchFiltersProps): React.JSX.Element;

export declare function SearchResult(props: SearchResultProps): React.JSX.Element;

export declare function SearchResults(props: SearchResultsProps): import("react").JSX.Element;

export declare function Notice(props: NoticeProps): import("react").JSX.Element;

export declare function Breadcrumbs(props: BreadcrumbsProps): import("react").JSX.Element;

export declare function PageHeader(props: PageHeaderProps): React.JSX.Element;

export declare function Block(props: BlockProps): import("react").JSX.Element;

export declare function QuoteBlock(props: QuoteBlockProps): import("react").JSX.Element;

export declare function RoleMenu(props: RoleMenuProps): import("react").JSX.Element;

export declare function Attachment(props: AttachmentProps): import("react").JSX.Element;

export declare function ChildPages(props: ChildPagesProps): import("react").JSX.Element;

export declare function LinkedView(props: LinkedViewProps): React.JSX.Element | null;

export declare function Backlinks(props: BacklinksProps): React.JSX.Element;

export declare function BlockMenu(props: BlockMenuProps): import("react").JSX.Element;

export declare function InsertMenu(props: InsertMenuProps): import("react").JSX.Element;

export declare function AccessPanel(props: AccessPanelProps): React.JSX.Element;

export declare function BlockAccessPopover(props: BlockAccessPopoverProps): React.JSX.Element;

export declare function MobileBar(props: MobileBarProps): import("react").JSX.Element;

export declare function MobileDrawer(props: MobileDrawerProps): import("react").JSX.Element;

export declare function BottomSheet(props: BottomSheetProps): React.JSX.Element;

export declare function SheetActions(props: SheetActionsProps): React.JSX.Element;

export declare function SheetMenu(props: SheetMenuProps): import("react").JSX.Element;

export declare function KeyboardBar(props: KeyboardBarProps): import("react").JSX.Element;

export declare function GoogleButton(props: GoogleButtonProps): import("react").JSX.Element;

export declare function AuthCard(props: AuthCardProps): React.JSX.Element;

export declare function WorkspaceList(props: WorkspaceListProps): React.JSX.Element;

export declare function FileState(props: FileStateProps): import("react").JSX.Element;

export declare function FileAccess(props: FileAccessProps): import("react").JSX.Element;

export declare function FileTable(props: FileTableProps): import("react").JSX.Element;

export declare function FilePeek(props: FilePeekProps): React.DetailedReactHTMLElement<{

export declare function Dropzone(props: DropzoneProps): import("react").JSX.Element;

export declare function UploadQueue(props: UploadQueueProps): React.JSX.Element;

export declare function Dialog(props: DialogProps): React.JSX.Element | null;

export declare function DeviceStatus(props: DeviceStatusProps): import("react").JSX.Element;

export declare function ModeChoice(props: ModeChoiceProps): React.JSX.Element;

export declare function PairingCode(props: PairingCodeProps): import("react").JSX.Element;

export declare function HelperWindow(props: HelperWindowProps): React.JSX.Element;

export declare function CodeField(props: CodeFieldProps): React.JSX.Element;

export declare function DeviceList(props: DeviceListProps): import("react").JSX.Element;

export declare function JobProgress(props: JobProgressProps): import("react").JSX.Element;

export declare function PagePicker(props: PagePickerProps): React.JSX.Element;

export declare function Field(props: FieldProps): React.JSX.Element;

export declare function AudienceChoice(props: AudienceChoiceProps): React.JSX.Element;

export declare function Stepper(props: StepperProps): import("react").JSX.Element;

export declare function FieldMapping(props: FieldMappingProps): import("react").JSX.Element;

export declare function ImportReport(props: ImportReportProps): import("react").JSX.Element;

export declare function TaskProgress(props: TaskProgressProps): import("react").JSX.Element;

export declare function PdfViewer(props: PdfViewerProps): React.JSX.Element;

export declare function FragmentActions(props: FragmentActionsProps): import("react").JSX.Element;

export declare function AudioPlayer(props: AudioPlayerProps): import("react").JSX.Element;

export declare function TranscriptTable(props: TranscriptTableProps): React.JSX.Element;

export declare function RecapDraft(props: RecapDraftProps): React.JSX.Element;

export declare function SettingsWindow(props: SettingsWindowProps): React.JSX.Element;

export declare function SettingRow(props: SettingRowProps): import("react").JSX.Element;

export declare function MemberList(props: MemberListProps): import("react").JSX.Element;

export declare function AiConnection(props: AiConnectionProps): React.JSX.Element;

export declare function SourceVersionList(props: SourceVersionListProps): import("react").JSX.Element;

export declare function FilterBuilder(props: FilterBuilderProps): import("react").JSX.Element;

export declare function PropertyMenu(props: PropertyMenuProps): import("react").JSX.Element;

export declare function RecordPeek(props: RecordPeekProps): React.JSX.Element;

export declare function PropertyList(props: PropertyListProps): import("react").JSX.Element;

export declare function TemplateMenu(props: TemplateMenuProps): import("react").JSX.Element;

export declare function BoardCanvas(props: BoardCanvasProps): React.JSX.Element;

export declare function BoardToolbar(props: BoardToolbarProps): React.JSX.Element;

export declare function BoardItem(props: BoardItemProps): React.JSX.Element;

export declare function RollResult(props: RollResultProps): import("react").JSX.Element;

export declare function ModuleBadge(props: ModuleBadgeProps): import("react").JSX.Element;

export declare function DiceComposer(props: DiceComposerProps): React.JSX.Element;

export declare function ChatMessage(props: ChatMessageProps): import("react").JSX.Element;

export declare function ChatPanel(props: ChatPanelProps): React.JSX.Element;

export declare function DiceBlock(props: DiceBlockProps): React.JSX.Element | null;

export declare const iconNames: string[];

export declare const widgetKinds: { name: string; desc: string; icon: string }[];
