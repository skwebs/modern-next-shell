"use client";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Check, Monitor, Moon, PanelLeft, PanelRight, Sun } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageHeading } from "@/components/layout/page-heading";
import { cn } from "@/lib/utils";
function Choice({ active, onClick, icon: Icon, title, detail }: { active: boolean; onClick: () => void; icon: LucideIcon; title: string; detail: string }) {
  return <button onClick={onClick} className={cn("flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-colors", active ? "border-primary/50 bg-accent/60" : "border-border hover:bg-accent/40")}><span className="grid size-9 place-items-center rounded-lg bg-background"><Icon className="size-4"/></span><span className="min-w-0 flex-1"><span className="block text-sm font-medium">{title}</span><span className="mt-0.5 block text-xs text-muted-foreground">{detail}</span></span>{active && <Check className="size-4 text-primary"/>}</button>;
}
export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [position, setPosition] = useState<"left"|"right">("left");
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
    const value = localStorage.getItem("workspace-sidebar-position");
    if (value === "right") setPosition("right");
  }, []);
  const updatePosition = (value: "left"|"right") => { setPosition(value); localStorage.setItem("workspace-sidebar-position", value); window.dispatchEvent(new CustomEvent("workspace:sidebar-position", { detail: value })); };
  return <><PageHeading eyebrow="Preferences" title="Settings" description="Customize how your workspace looks and behaves."/><div className="grid max-w-3xl gap-6"><section className="surface-card rounded-2xl p-5 sm:p-6"><h2 className="text-sm font-semibold">Appearance</h2><p className="mt-1 text-xs text-muted-foreground">Choose the theme used across the application.</p><div className="mt-4 grid gap-3 sm:grid-cols-3"><Choice active={mounted && theme === "light"} onClick={()=>setTheme("light")} icon={Sun} title="Light" detail="Bright interface"/><Choice active={mounted && theme === "dark"} onClick={()=>setTheme("dark")} icon={Moon} title="Dark" detail="Low-light interface"/><Choice active={mounted && theme === "system"} onClick={()=>setTheme("system")} icon={Monitor} title="System" detail="Follow device"/></div></section><section className="surface-card rounded-2xl p-5 sm:p-6"><h2 className="text-sm font-semibold">Sidebar position</h2><p className="mt-1 text-xs text-muted-foreground">Choose which side the desktop sidebar appears on. On mobile, the drawer opens from the selected side.</p><div className="mt-4 grid gap-3 sm:grid-cols-2"><Choice active={position === "left"} onClick={()=>updatePosition("left")} icon={PanelLeft} title="Left side" detail="Sidebar on the left"/><Choice active={position === "right"} onClick={()=>updatePosition("right")} icon={PanelRight} title="Right side" detail="Sidebar on the right"/></div></section><section className="surface-card rounded-2xl p-5 sm:p-6"><h2 className="text-sm font-semibold">Responsive navigation</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Primary navigation stays in the sidebar drawer. Messages, Notifications and Help remain available in the fixed mobile bottom navigation. These rules are controlled by viewport width, not device detection.</p></section></div></>;
}
