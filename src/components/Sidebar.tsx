import { useState } from "react";
import { NavLink } from "react-router";
import { ChevronDown, ChevronRight, PanelLeftClose, PanelLeftOpen, Star, Monitor, Bot, type LucideIcon } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type NavItem = {
	label: string;
	href?: string;
	icon?: LucideIcon;
	children?: NavItem[];
};

const navItems: NavItem[] = [
	{
		label: "Introduction",
		icon: Star,
		children: [
			{ label: "Installation", href: "/intro/installation" },
			{ label: "Set up Claude Code", href: "/intro/claude-setup" },
		],
	},
	{
		label: "Understanding Websites",
		icon: Monitor,
		children: [
			{ label: "HTML, CSS & Javascript", href: "/websites/basics" },
		],
	},
	{
		label: "Understanding LLMs",
		icon: Bot,
		href: "/llm",
	},
];

function NavSection({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
	const [open, setOpen] = useState(true);

	const Icon = item.icon;

	if (!item.children) {
		return (
			<NavLink
				to={item.href!}
				className={({ isActive }) =>
					cn(
						"flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
						isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground",
						collapsed && "justify-center px-2",
					)
				}
				title={collapsed ? item.label : undefined}
			>
				{Icon && <Icon className="h-4 w-4 shrink-0" />}
				{!collapsed && item.label}
			</NavLink>
		);
	}

	if (collapsed) {
		return (
			<div className="flex flex-col items-center gap-1">
				{Icon && (
					<span className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground" title={item.label}>
						<Icon className="h-4 w-4" />
					</span>
				)}
			</div>
		);
	}

	return (
		<Collapsible open={open} onOpenChange={setOpen}>
			<CollapsibleTrigger asChild>
				<button
					type="button"
					className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors hover:bg-accent hover:text-accent-foreground"
				>
					{Icon && <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />}
					<span className="flex-1 text-left">{item.label}</span>
					{open ? (
						<ChevronDown className="h-4 w-4 text-muted-foreground" />
					) : (
						<ChevronRight className="h-4 w-4 text-muted-foreground" />
					)}
				</button>
			</CollapsibleTrigger>
			<CollapsibleContent className="pl-3">
				<div className="flex flex-col gap-1 border-l border-border pl-3 pt-1">
					{item.children.map((child) => (
						<NavLink
							key={child.href}
							to={child.href!}
							className={({ isActive }) =>
								cn(
									"rounded-md px-3 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
									isActive
										? "bg-accent text-accent-foreground font-medium"
										: "text-muted-foreground",
								)
							}
						>
							{child.label}
						</NavLink>
					))}
				</div>
			</CollapsibleContent>
		</Collapsible>
	);
}

export function Sidebar() {
	const [collapsed, setCollapsed] = useState(false);

	return (
		<aside
			className={cn(
				"flex h-screen flex-col border-r border-border bg-sidebar transition-all duration-300",
				collapsed ? "w-14" : "w-64",
			)}
		>
			{/* Header */}
			<div
				className={cn(
					"flex items-center border-b border-border px-3 py-4",
					collapsed ? "justify-center" : "justify-between",
				)}
			>
				{!collapsed && (
					<span className="text-sm font-semibold text-sidebar-foreground">
						Aevor Labs
					</span>
				)}
				<Button
					variant="ghost"
					size="icon"
					onClick={() => setCollapsed(!collapsed)}
					className="h-7 w-7 shrink-0"
				>
					{collapsed ? (
						<PanelLeftOpen className="h-4 w-4" />
					) : (
						<PanelLeftClose className="h-4 w-4" />
					)}
				</Button>
			</div>

			{/* Nav */}
			<ScrollArea className="flex-1">
				<nav className="flex flex-col gap-1 p-2">
					{navItems.map((item) => (
						<NavSection key={item.label} item={item} collapsed={collapsed} />
					))}
				</nav>
			</ScrollArea>
		</aside>
	);
}
