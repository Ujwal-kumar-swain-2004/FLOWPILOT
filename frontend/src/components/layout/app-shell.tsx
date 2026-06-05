import {
  BarChart3, Bell, CheckSquare2, ChevronDown, Command, FolderKanban,
  Goal, LayoutDashboard, Layers3, LogOut, Menu, PanelLeftClose, Search,
  Settings, Sparkles, Target, TimerReset, X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/auth-context";

const nav = [
  { to: "/", label: "Overview", icon: LayoutDashboard },
  { to: "/my-day", label: "My Day", icon: Target },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/board", label: "Board", icon: CheckSquare2 },
  { to: "/sprints", label: "Sprints", icon: TimerReset },
  { to: "/goals", label: "Goals & Habits", icon: Goal },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout, isDemo } = useAuth();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="noise min-h-screen text-zinc-100">
      {open && <button aria-label="Close navigation" onClick={() => setOpen(false)}
        className="fixed inset-0 z-30 bg-black/65 backdrop-blur-sm lg:hidden" />}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-white/[.065] bg-[#0b0c10]/95 p-3 backdrop-blur-xl transition-all duration-300",
        collapsed ? "w-[76px]" : "w-[248px]", open ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
      )}>
        <div className="flex h-12 items-center justify-between px-2">
          <div className="flex items-center gap-3 overflow-hidden">
            <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-brand-500 text-white">
              <Layers3 className="size-[17px]" />
            </span>
            {!collapsed && <span className="text-xs font-bold tracking-[.16em]">FLOWPILOT</span>}
          </div>
          <button onClick={() => setOpen(false)} className="text-zinc-500 lg:hidden"><X className="size-5" /></button>
        </div>
        {!collapsed && (
          <button className="mt-4 flex h-9 items-center gap-2 rounded-xl border border-white/[.07] bg-white/[.025] px-3 text-xs text-zinc-500 hover:bg-white/[.045]">
            <Search className="size-3.5" />Search anything
            <span className="ml-auto flex items-center gap-1 font-mono text-[10px]"><Command className="size-2.5" />K</span>
          </button>
        )}
        <nav className="mt-6 flex-1 space-y-1" aria-label="Primary navigation">
          {!collapsed && <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[.16em] text-zinc-600">Workspace</p>}
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={() => setOpen(false)}
              title={collapsed ? label : undefined}
              className={({ isActive }) => cn(
                "group flex h-10 items-center gap-3 rounded-xl px-3 text-sm transition-colors",
                isActive ? "bg-white/[.075] text-white" : "text-zinc-500 hover:bg-white/[.04] hover:text-zinc-200",
                collapsed && "justify-center px-0",
              )}>
              <Icon className="size-[17px] shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>
        {!collapsed && (
          <div className="mb-3 rounded-2xl border border-brand-400/10 bg-gradient-to-br from-brand-500/10 to-transparent p-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-brand-400"><Sparkles className="size-3.5" />Weekly pulse</div>
            <p className="mt-2 text-xs leading-5 text-zinc-500">You completed 18% more work than last week.</p>
          </div>
        )}
        <div className={cn("flex items-center gap-3 border-t border-white/[.06] pt-3", collapsed && "justify-center")}>
          <div className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-cyan-400 text-xs font-bold text-white">
            {user?.displayName.split(" ").map((part) => part[0]).slice(0, 2).join("")}
          </div>
          {!collapsed && <>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium">{user?.displayName}</p>
              <p className="truncate text-[10px] text-zinc-600">{isDemo ? "Demo workspace" : user?.email}</p>
            </div>
            <button onClick={logout} title="Sign out" className="text-zinc-600 hover:text-zinc-300"><LogOut className="size-4" /></button>
          </>}
        </div>
      </aside>

      <div className={cn("transition-[padding] duration-300", collapsed ? "lg:pl-[76px]" : "lg:pl-[248px]")}>
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-white/[.06] bg-[#08090c]/75 px-4 backdrop-blur-xl sm:px-7">
          <button onClick={() => setOpen(true)} aria-label="Open navigation" className="mr-3 text-zinc-400 lg:hidden"><Menu /></button>
          <button onClick={() => setCollapsed((value) => !value)} aria-label="Toggle sidebar"
            className="mr-5 hidden text-zinc-600 hover:text-zinc-300 lg:block"><PanelLeftClose className={cn("size-4 transition-transform", collapsed && "rotate-180")} /></button>
          <div className="flex items-center gap-2 text-xs text-zinc-600">
            Personal workspace <ChevronDown className="size-3" />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Button variant="ghost" size="icon" aria-label="Notifications"><Bell className="size-4" /></Button>
            <Button variant="ghost" size="icon" aria-label="Settings"><Settings className="size-4" /></Button>
          </div>
        </header>
        <main className="mx-auto max-w-[1540px] p-4 sm:p-7 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

