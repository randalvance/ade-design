import type * as React from 'react';

type Children = { children?: React.ReactNode; className?: string };

/** Lucide icon names bundled with the system (24px grid, 2px stroke). Entity keys (paw, app, cart, dashboard, flask) also resolve. */
export type IconName =
  | 'paw-print' | 'app-window' | 'globe' | 'server' | 'database' | 'cloud' | 'code' | 'terminal' | 'palette' | 'layers'
  | 'blocks' | 'box' | 'smartphone' | 'shopping-cart' | 'layout-dashboard' | 'shield' | 'bug' | 'flask-conical' | 'rocket' | 'zap'
  | 'sparkles' | 'brain' | 'bot' | 'cpu' | 'cog' | 'wrench' | 'hammer' | 'factory' | 'workflow' | 'folder'
  | 'check' | 'chevron-down' | 'chevron-right' | 'mic' | 'arrow-up' | 'square' | 'plus' | 'search' | 'settings' | 'x'
  | 'circle-check' | 'clock' | 'circle-x' | 'loader-circle' | 'message-square' | 'circle-pause' | 'refresh-ccw' | 'copy'
  | 'thumbs-up' | 'thumbs-down' | 'panel-left' | 'inbox' | 'users' | 'plug' | 'ellipsis';

export interface IconProps { name: IconName | string; size?: number; strokeWidth?: number; label?: string; spin?: boolean; className?: string; style?: React.CSSProperties }
export declare function Icon(props: IconProps): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'secondary' | 'ghost' | 'destructive' | 'link';
  size?: 'default' | 'xs' | 'sm' | 'lg' | 'icon' | 'icon-xs' | 'icon-sm' | 'icon-lg';
  /** Icon before the label (tightens start padding, as data-icon="inline-start" does in the app). */
  icon?: IconName;
  iconEnd?: IconName;
}
export declare function Button(props: ButtonProps): React.ReactElement;

export interface SuggestionProps extends Children { suggestion: string; onClick?: (suggestion: string) => void }
export declare function Suggestion(props: SuggestionProps): React.ReactElement;
export declare function Suggestions(props: Children): React.ReactElement;

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export declare function Input(props: InputProps): React.ReactElement;
export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
export declare function Textarea(props: TextareaProps): React.ReactElement;
export declare function Label(props: Children & { htmlFor?: string }): React.ReactElement;
export declare function FieldLabel(props: Children & { htmlFor?: string }): React.ReactElement;

export interface SelectOption { value: string; label: string; icon?: React.ReactNode }
export interface SelectProps { options: SelectOption[]; value?: string; placeholder?: string; size?: 'default' | 'sm'; /** Render the list open beneath the trigger (static). */ open?: boolean; className?: string; 'aria-label'?: string }
export declare function Select(props: SelectProps): React.ReactElement;

export interface CheckboxProps { checked?: boolean; defaultChecked?: boolean; onCheckedChange?: (checked: boolean) => void; disabled?: boolean; id?: string; className?: string; 'aria-label'?: string }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export interface SwitchProps extends CheckboxProps { size?: 'default' | 'sm' }
export declare function Switch(props: SwitchProps): React.ReactElement;

export interface TabsProps { tabs: { value: string; label: string; icon?: IconName }[]; value?: string; defaultValue?: string; onValueChange?: (value: string) => void; variant?: 'default' | 'line'; children?: React.ReactNode | ((value: string) => React.ReactNode); className?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;

export interface BadgeProps extends Children { variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link'; icon?: IconName }
export declare function Badge(props: BadgeProps): React.ReactElement;
export declare function Kbd(props: Children): React.ReactElement;
export declare function Separator(props: { orientation?: 'horizontal' | 'vertical'; decorative?: boolean; className?: string }): React.ReactElement;
export declare function Skeleton(props: { className?: string; style?: React.CSSProperties }): React.ReactElement;
export declare function Spinner(props: { size?: number; className?: string }): React.ReactElement;

export type ThreadStatus = 'running' | 'needs-input' | 'done' | 'error' | 'idle';
export type McpStatus = 'connected' | 'disconnected' | 'error';
export interface StatusDotProps { status: ThreadStatus | McpStatus; label?: string; size?: 'default' | 'sm'; className?: string }
export declare function StatusDot(props: StatusDotProps): React.ReactElement;

export interface EntityIconProps { icon: string; /** One of the entity-* accent colors. */ color: string; size?: 'sm' | 'md' | 'lg'; /** Disabled factory: 50% and grayscale. */ muted?: boolean; className?: string }
export declare function EntityIcon(props: EntityIconProps): React.ReactElement;
export interface AgentAvatarProps { name: string; color?: string; photo?: string; size?: 'sm' | 'md' | 'lg'; className?: string }
export declare function AgentAvatar(props: AgentAvatarProps): React.ReactElement;

export interface CardProps extends Children { title?: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode; footer?: React.ReactNode; size?: 'default' | 'sm' }
export declare function Card(props: CardProps): React.ReactElement;
export interface SectionProps extends Children { title: string; description?: string; action?: React.ReactNode }
export declare function Section(props: SectionProps): React.ReactElement;
export interface EmptyProps extends Children { title: string; description?: React.ReactNode; icon?: IconName }
export declare function Empty(props: EmptyProps): React.ReactElement;

export type MenuItem = '-' | { label: string; icon?: IconName; shortcut?: string; destructive?: boolean; disabled?: boolean; focus?: boolean; heading?: boolean; separator?: boolean };
export declare function Menu(props: { items: MenuItem[]; width?: number; className?: string }): React.ReactElement;
export interface DropdownMenuProps { trigger?: React.ReactNode; items: MenuItem[]; width?: number }
export declare function DropdownMenu(props: DropdownMenuProps): React.ReactElement;
export interface TooltipProps { content: React.ReactNode; kbd?: string; children: React.ReactNode }
export declare function Tooltip(props: TooltipProps): React.ReactElement;
export interface DialogProps { title: React.ReactNode; description?: React.ReactNode; footer?: React.ReactNode; children?: React.ReactNode; /** false: fixed over the viewport. */ inline?: boolean }
export declare function Dialog(props: DialogProps): React.ReactElement;

export declare function Sidebar(props: Children): React.ReactElement;
export declare function SidebarHeader(props: Children): React.ReactElement;
export declare function SidebarFooter(props: Children): React.ReactElement;
export declare function SidebarGroup(props: Children & { label?: string; action?: React.ReactNode }): React.ReactElement;
export interface SidebarItemProps { children: React.ReactNode; icon?: IconName; leading?: React.ReactNode; subtitle?: string; active?: boolean; badge?: React.ReactNode; kbd?: string; size?: 'default' | 'sm' }
export declare function SidebarItem(props: SidebarItemProps): React.ReactElement;
export declare function AppMark(props: { name?: string; tagline?: string }): React.ReactElement;
export interface PageHeaderProps extends Children { title?: string; breadcrumb?: { label: string; icon?: IconName }[]; count?: number }
export declare function PageHeader(props: PageHeaderProps): React.ReactElement;

export interface MessageProps extends Children { from: 'user' | 'assistant'; author?: React.ReactNode; actions?: { icon: IconName; label: string }[] }
export declare function Message(props: MessageProps): React.ReactElement;
export type ToolState = 'input-streaming' | 'input-available' | 'approval-requested' | 'output-available' | 'output-error' | 'output-denied';
export interface ToolProps { name: string; state: ToolState; input?: unknown; output?: unknown; errorText?: string; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void; className?: string }
export declare function Tool(props: ToolProps): React.ReactElement;
export interface ReasoningProps extends Children { streaming?: boolean; duration?: number; open?: boolean; defaultOpen?: boolean; onOpenChange?: (open: boolean) => void }
export declare function Reasoning(props: ReasoningProps): React.ReactElement;
export interface ShimmerProps { children: string; as?: string; duration?: number; spread?: number; className?: string }
export declare function Shimmer(props: ShimmerProps): React.ReactElement;
export interface CodeBlockProps { code: string; language?: string; filename?: string; showLineNumbers?: boolean; className?: string }
export declare function CodeBlock(props: CodeBlockProps): React.ReactElement;
export interface PromptInputProps { placeholder?: string; defaultValue?: string; listening?: boolean; status?: 'ready' | 'submitted' | 'streaming' | 'error'; onSubmit?: (text: string) => void; className?: string }
export declare function PromptInput(props: PromptInputProps): React.ReactElement;

export interface KanbanCardProps { title: string; labels?: string[]; ticket?: string; updated?: string; agent?: { name: string; color: string }; active?: boolean; ready?: boolean; dragging?: boolean; className?: string }
export declare function KanbanCard(props: KanbanCardProps): React.ReactElement;
export interface KanbanColumnProps { title: string; icon?: IconName; dropTarget?: boolean; onAdd?: false | (() => void); children?: React.ReactNode; className?: string }
export declare function KanbanColumn(props: KanbanColumnProps): React.ReactElement;

declare global { interface Window { Primepaw: typeof import('./index') } }
