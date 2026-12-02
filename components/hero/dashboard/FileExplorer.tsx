import { ChevronRight, FileCode, FolderOpen } from "lucide-react";

const tree = [
  { name: "src", type: "folder" as const, open: true },
  { name: "orchestrator.ts", type: "file" as const, active: true },
  { name: "types.ts", type: "file" as const },
  { name: "lib", type: "folder" as const },
  { name: "workspace.config.ts", type: "file" as const },
];

export function FileExplorer() {
  return (
    <div className="hidden w-[130px] shrink-0 flex-col border-r border-white/[0.06] bg-[#070E19] md:flex">
      <p className="border-b border-white/[0.06] px-3 py-2 text-[10px] font-medium uppercase tracking-wide text-nova-text-muted">
        Explorer
      </p>
      <ul className="flex-1 space-y-0.5 p-2">
        {tree.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              className={`flex w-full items-center gap-1 rounded px-1.5 py-1 text-left text-[10px] ${
                "active" in item && item.active
                  ? "bg-nova-electric/12 text-nova-light"
                  : "text-nova-text-muted hover:bg-white/[0.04]"
              }`}
            >
              {item.type === "folder" ? (
                <>
                  <ChevronRight
                    className={`h-3 w-3 ${item.open ? "rotate-90" : ""}`}
                  />
                  <FolderOpen className="h-3 w-3 text-nova-electric-2" />
                </>
              ) : (
                <>
                  <span className="w-3" />
                  <FileCode className="h-3 w-3" />
                </>
              )}
              <span className="truncate">{item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}