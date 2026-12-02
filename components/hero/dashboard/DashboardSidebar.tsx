import {
  Bot,
  Boxes,
  Code2,
  FolderKanban,
  LayoutDashboard,
  Plug,
  Settings,
} from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Workspace", active: true },
  { icon: FolderKanban, label: "Projects", active: false },
  { icon: Bot, label: "AI Assistant", active: false },
  { icon: Code2, label: "Codebase", active: false },
  { icon: Plug, label: "Integrations", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export function DashboardSidebar() {
  return (
    <aside className="hidden w-[148px] shrink-0 flex-col border-r border-white/[0.06] bg-[#060D18] sm:flex">
      <div className="border-b border-white/[0.06] px-3 py-3">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-nova-text-muted">
          Project Orion
        </p>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-2">
        {items.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            type="button"
            className={`flex items-center gap-2 rounded-md px-2 py-2 text-left text-[11px] transition-colors ${
              active
                ? "bg-nova-electric/15 text-nova-light"
                : "text-nova-text-muted hover:bg-white/[0.04] hover:text-nova-text-secondary"
            }`}
          >
            <Icon
              className={`h-3.5 w-3.5 shrink-0 ${
                active ? "text-nova-electric-2" : ""
              }`}
            />
            <span className="truncate">{label}</span>
          </button>
        ))}
      </nav>
      <div className="border-t border-white/[0.06] p-2">
        <div className="flex items-center gap-2 rounded-md px-2 py-1.5">
          <Boxes className="h-3.5 w-3.5 text-nova-text-muted" />
          <span className="text-[10px] text-nova-text-muted">3 modules</span>
        </div>
      </div>
    </aside>
  );
}