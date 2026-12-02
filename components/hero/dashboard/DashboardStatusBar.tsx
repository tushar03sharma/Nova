import { GitBranch, Circle } from "lucide-react";

export function DashboardStatusBar() {
  return (
    <footer className="flex items-center justify-between border-t border-white/[0.06] bg-[#050A14] px-3 py-1.5 text-[10px] text-nova-text-muted">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1.5">
          <GitBranch className="h-3 w-3" />
          feature/workspace-sync
        </span>
        <span className="hidden items-center gap-1.5 sm:flex">
          <Circle className="h-2 w-2 fill-nova-electric-2 text-nova-electric-2" />
          Build passing
        </span>
      </div>
      <div className="flex items-center gap-3">
        <span>TypeScript</span>
        <span className="text-nova-light">5.4</span>
        <span className="hidden sm:inline">UTF-8</span>
      </div>
    </footer>
  );
}