// KMS Catalog components (window.Kms). Types document the props; they are not type-checked.
import * as React from "react";

export interface RootProps { children: React.ReactNode; className?: string; style?: React.CSSProperties; }
export declare function Root(props: RootProps): React.ReactElement | null;

export interface IconProps { name: string; size?: number; color?: string; strokeWidth?: number; label?: string; className?: string; style?: React.CSSProperties; }
export declare function Icon(props: IconProps): React.ReactElement | null;

export interface ButtonProps { variant?: 'primary' | 'secondary' | 'danger' | 'text' | 'ghost'; tone?: 'danger'; size?: 'sm' | 'lg'; icon?: string; iconOnly?: boolean; ariaLabel?: string; href?: string; type?: 'button' | 'submit'; disabled?: boolean; hasPopup?: string; expanded?: boolean; controls?: string; tabIndex?: number; onClick?: () => void; children?: React.ReactNode; style?: React.CSSProperties; }
export declare function Button(props: ButtonProps): React.ReactElement | null;

export interface SplitButtonProps { children?: React.ReactNode; menuLabel?: string; onClick?: () => void; }
export declare function SplitButton(props: SplitButtonProps): React.ReactElement | null;

export interface ChipProps { active?: boolean; icon?: string; children: React.ReactNode; onClick?: () => void; }
export declare function Chip(props: ChipProps): React.ReactElement | null;

export interface RelationChipProps { children: React.ReactNode; href?: string | null; }
export declare function RelationChip(props: RelationChipProps): React.ReactElement | null;

export interface SelectProps { tone?: 'neutral' | 'info' | 'danger' | 'success'; children: React.ReactNode; }
export declare function Select(props: SelectProps): React.ReactElement | null;

export interface AvatarProps { initial: string; size?: number; tone?: 'navy' | 'amber'; }
export declare function Avatar(props: AvatarProps): React.ReactElement | null;

export interface PersonProps { name: string; initial?: string; size?: number; }
export declare function Person(props: PersonProps): React.ReactElement | null;

export interface WorkspaceHeadingProps { workspace: string; prefix?: string; }
export declare function WorkspaceHeading(props: WorkspaceHeadingProps): React.ReactElement | null;

export interface SearchFieldProps { label?: string; placeholder?: string; shortcut?: string | false; submitLabel?: string; defaultValue?: string; }
export declare function SearchField(props: SearchFieldProps): React.ReactElement | null;

export interface SidebarProps { children?: React.ReactNode; footer?: React.ReactNode; collapsed?: boolean; onToggle?: (collapsed: boolean) => void; product?: string; createLabel?: string; label?: string; style?: React.CSSProperties; }
export declare function Sidebar(props: SidebarProps): React.ReactElement | null;

export interface SidebarFooterProps { children: React.ReactNode; }
export declare function SidebarFooter(props: SidebarFooterProps): React.ReactElement | null;

export interface NavGroupProps { label: string; children: React.ReactNode; }
export declare function NavGroup(props: NavGroupProps): React.ReactElement | null;

export interface NavItemProps { label: string; icon?: string; count?: number | string; indent?: boolean; current?: boolean; href?: string; as?: 'a' | 'button'; variant?: 'account'; initial?: string; expanded?: boolean; ariaLabel?: string; onClick?: () => void; }
export declare function NavItem(props: NavItemProps): React.ReactElement | null;

export interface AccountMenuProps { name: string; email?: string; focused?: number; docked?: boolean; signOutLabel?: string; style?: React.CSSProperties; }
export declare function AccountMenu(props: AccountMenuProps): React.ReactElement | null;

export interface HomeIntroProps { children?: React.ReactNode; customizeLabel?: string; onCustomize?: () => void; }
export declare function HomeIntro(props: HomeIntroProps): React.ReactElement | null;

export interface WidgetProps { kind: string; title?: string; subtitle?: React.ReactNode | (string | { text: string; href?: string })[]; action?: React.ReactNode; actionLabel?: string; actionHref?: string; toolsInHeader?: boolean; width?: 'half' | 'full'; editing?: boolean; menuOpen?: boolean; first?: boolean; last?: boolean; id?: string; hideHeader?: boolean; children?: React.ReactNode; style?: React.CSSProperties; bodyStyle?: React.CSSProperties; }
export declare function Widget(props: WidgetProps): React.ReactElement | null;

export interface WidgetActionsMenuProps { width?: 'half' | 'full'; first?: boolean; last?: boolean; focusChecked?: boolean; label?: string; id?: string; }
export declare function WidgetActionsMenu(props: WidgetActionsMenuProps): React.ReactElement | null;

export interface CallNumberListProps { items: { callNumber: string; title: string; kind?: string; meta?: string; href?: string }[]; }
export declare function CallNumberList(props: CallNumberListProps): React.ReactElement | null;

export interface RecordCardProps { callNumber: string; title: string; href?: string; properties: { label: string; value: React.ReactNode | object | object[] }[]; }
export declare function RecordCard(props: RecordCardProps): React.ReactElement | null;

export interface DataTableProps { columns: { label: string; icon?: string }[]; rows: (null | string | { kind: 'title' | 'relation' | 'select' | 'person' | 'muted' | 'empty' | 'text'; text?: string; tone?: string; initial?: string; href?: string; icon?: string })[][]; count?: number; newLabel?: string; footer?: boolean; flush?: boolean; minWidth?: number; }
export declare function DataTable(props: DataTableProps): React.ReactElement | null;

export interface PinnedLinksProps { items: { title: string; kind?: string; icon?: string; href?: string }[]; hiddenCount?: number; }
export declare function PinnedLinks(props: PinnedLinksProps): React.ReactElement | null;

export interface PagePreviewProps { heading?: string; more?: string; children?: React.ReactNode; }
export declare function PagePreview(props: PagePreviewProps): React.ReactElement | null;

export interface EditBarProps { id?: string; title?: string; description?: string; canSetDefault?: boolean; resetOpen?: boolean; doneLabel?: string; }
export declare function EditBar(props: EditBarProps): React.ReactElement | null;

export interface StatusLineProps { children: React.ReactNode; undoLabel?: string; onUndo?: () => void; }
export declare function StatusLine(props: StatusLineProps): React.ReactElement | null;

export interface AddWidgetPanelProps { items?: { name: string; desc: string; icon: string }[]; }
export declare function AddWidgetPanel(props: AddWidgetPanelProps): React.ReactElement | null;

export interface EmptyStateProps { title: string; description?: string; icon?: string; tone?: 'error'; before?: React.ReactNode; children?: React.ReactNode; }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement | null;

export interface SkeletonProps { lines?: number; label?: string; }
export declare function Skeleton(props: SkeletonProps): React.ReactElement | null;

export interface ConfirmDialogProps { title: string; description?: string; confirmLabel?: string; cancelLabel?: string; tone?: 'danger'; open?: boolean; contained?: boolean; placement?: 'center' | 'top'; modal?: boolean; }
export declare function ConfirmDialog(props: ConfirmDialogProps): React.ReactElement | null;

export type MarkedText = (string | { mark: string } | { text: string })[];
export interface SearchResultProps { title: string; type?: string; icon?: string; service?: string; callNumber?: string; source?: (string | { text: string; href?: string })[]; href?: string; openLabel?: string; excerpt?: MarkedText; lang?: string; titleLang?: string; textLang?: string; match?: 'exact' | 'semantic' | 'crossLanguage'; matchNote?: string; replaces?: { text: string; href?: string; openLabel?: string }; replacedBy?: { text: string; href?: string }; comments?: { author: string; visibility: 'group' | 'private'; text: MarkedText | string }[]; references?: { text: string; href?: string }[]; text?: string; expanded?: boolean; extraAction?: React.ReactNode; }
export declare function SearchResult(props: SearchResultProps): React.ReactElement | null;

export interface SearchResultsProps { items: SearchResultProps[]; label?: string; }
export declare function SearchResults(props: SearchResultsProps): React.ReactElement | null;

export interface SearchSummaryProps { query: string; count: number; shown?: number; sortLabel?: string; }
export declare function SearchSummary(props: SearchSummaryProps): React.ReactElement | null;

export interface SearchFiltersProps { items: { label: string; count?: number; active?: boolean; all?: boolean; icon?: string }[]; tags?: boolean; label?: string; clearLabel?: string; }
export declare function SearchFilters(props: SearchFiltersProps): React.ReactElement | null;

export interface NoticeProps { title: string; description?: string; tone?: 'info' | 'warning'; icon?: string; children?: React.ReactNode; }
export declare function Notice(props: NoticeProps): React.ReactElement | null;

export type InlinePart = string | { strong: string } | { em: string } | { page: string; href?: string; icon?: string } | { deleted: string } | { link: string; href?: string } | { lang: string; text: string };
export interface Audience { names: string[]; more?: number; canChange?: boolean; }
export interface BreadcrumbsProps { items: { text: string; href?: string }[]; label?: string; }
export declare function Breadcrumbs(props: BreadcrumbsProps): React.ReactElement | null;
export interface PageHeaderProps { breadcrumbs?: { text: string; href?: string }[]; title?: string; placeholder?: string; meta?: React.ReactNode | (string | { text: string; href?: string })[]; save?: 'saved' | 'saving' | 'offline'; access?: boolean; accessLabel?: string; accessIcon?: string; accessOpen?: boolean; menu?: boolean; houseRule?: { text: string; href?: string; lang?: string }; }
export declare function PageHeader(props: PageHeaderProps): React.ReactElement | null;
export interface BlockProps { kind?: 'p' | 'h2' | 'h3' | 'ul' | 'ol' | 'custom'; content?: InlinePart[] | string; items?: (InlinePart[] | string)[]; placeholder?: string; caret?: boolean; editable?: boolean; active?: boolean; selected?: boolean; menuOpen?: boolean; restricted?: Audience; accessOpen?: boolean; popover?: React.ReactNode; style?: React.CSSProperties; children?: React.ReactNode; }
export declare function Block(props: BlockProps): React.ReactElement | null;
export interface QuoteSource { kind: 'pdf' | 'reference'; file?: string; page?: number | string; service?: string; title?: string; lang?: string; href?: string; }
export interface QuoteBlockProps { excerpt: InlinePart[] | string; lang?: string; source: QuoteSource; role?: 'none' | 'replaces'; editable?: boolean; active?: boolean; roleMenuOpen?: boolean; roleFocus?: 'none' | 'replaces'; restricted?: Audience; }
export declare function QuoteBlock(props: QuoteBlockProps): React.ReactElement | null;
export interface RoleMenuProps { value?: 'none' | 'replaces'; focus?: 'none' | 'replaces'; focusChecked?: boolean; }
export declare function RoleMenu(props: RoleMenuProps): React.ReactElement | null;
export interface AttachmentProps { name: string; meta?: string | string[]; icon?: string; href?: string; state?: 'ready' | 'uploading' | 'error'; progress?: number; error?: string; openLabel?: string; editable?: boolean; active?: boolean; }
export declare function Attachment(props: AttachmentProps): React.ReactElement | null;
export interface ChildPagesProps { items: { title: string; meta?: string; icon?: string; href?: string }[]; label?: string; editable?: boolean; active?: boolean; }
export declare function ChildPages(props: ChildPagesProps): React.ReactElement | null;
export interface LinkedViewProps { title: string; href?: string | null; subtitle?: string | (string | { text: string; href?: string })[]; columns?: DataTableProps['columns']; rows?: DataTableProps['rows']; count?: number; footer?: boolean; newLabel?: string; layout?: 'table' | 'cards'; cards?: RecordCardProps[]; state?: 'ready' | 'noaccess' | 'empty'; hiddenFor?: string; emptyText?: string; editable?: boolean; active?: boolean; }
export declare function LinkedView(props: LinkedViewProps): React.ReactElement | null;
export interface BacklinksProps { items: { title: string; href?: string; icon?: string; context?: string }[]; title?: string; emptyText?: string; }
export declare function Backlinks(props: BacklinksProps): React.ReactElement | null;
export interface BlockMenuProps { label?: string; focusAccess?: boolean; first?: boolean; last?: boolean; }
export declare function BlockMenu(props: BlockMenuProps): React.ReactElement | null;
export interface InsertMenuProps { query?: string; focused?: number; }
export declare function InsertMenu(props: InsertMenuProps): React.ReactElement | null;
export interface AccessMember { name: string; initial?: string; you?: boolean; level: string; hint?: string; fixed?: boolean; }
export interface AccessPanelProps { title?: string; inherited?: string; members?: AccessMember[]; general?: { label: string; hint?: string; level: string }; footer?: string; addLabel?: string; addPlaceholder?: string; readOnly?: boolean; modal?: boolean; style?: React.CSSProperties; }
export declare function AccessPanel(props: AccessPanelProps): React.ReactElement | null;
export interface BlockAccessPopoverProps { restricted?: boolean; members?: { name: string; you?: boolean; youNote?: string; checked?: boolean; noAccess?: boolean }[]; note?: string; style?: React.CSSProperties; }
export declare function BlockAccessPopover(props: BlockAccessPopoverProps): React.ReactElement | null;
export interface MobileBarProps { workspace: string; }
export declare function MobileBar(props: MobileBarProps): React.ReactElement | null;

export declare const iconNames: string[];
export declare const widgetKinds: { name: string; desc: string; icon: string }[];
