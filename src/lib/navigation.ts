import { Activity, Bell, CircleHelp, FileText, FolderKanban, LayoutDashboard, MessageSquare, Settings2, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
export type NavItem = { label: string; href: string; icon: LucideIcon; description: string; badge?: string };
export const primaryNavigation: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, description: "Your workspace at a glance" },
  { label: "Analytics", href: "/analytics", icon: Activity, description: "Metrics, trends and performance" },
  { label: "Projects", href: "/projects", icon: FolderKanban, description: "Organize work and track progress" },
  { label: "Documents", href: "/documents", icon: FileText, description: "Your files and shared resources" },
  { label: "Team", href: "/team", icon: Users, description: "People and collaboration" },
  { label: "Settings", href: "/settings", icon: Settings2, description: "Workspace preferences" }
];
export const secondaryNavigation: NavItem[] = [
  { label: "Messages", href: "/messages", icon: MessageSquare, description: "Conversations and updates", badge: "3" },
  { label: "Notifications", href: "/notifications", icon: Bell, description: "Recent activity and alerts", badge: "5" },
  { label: "Help", href: "/help", icon: CircleHelp, description: "Guides and support" }
];
export const allNavigation = [...primaryNavigation, ...secondaryNavigation];
