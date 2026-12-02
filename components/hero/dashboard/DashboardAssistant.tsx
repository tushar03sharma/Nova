import { CheckCircle2, Sparkles, Zap } from "lucide-react";

const suggestions = [
  {
    title: "Extract sync logic",
    detail: "Move context merge into a reusable service",
  },
  {
    title: "Add error boundary",
    detail: "Wrap loadContext with typed NovaError handling",
  },
];

const activity = [
  { text: "Indexed 142 files", time: "2m ago" },
  { text: "Branch diff analyzed", time: "8m ago" },
];

export function DashboardAssistant() {
  return (
    <aside className="hidden w-[200px] shrink-0 flex-col border-l border-white/[0.06] bg-[#07101C] lg:flex">
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2.5">
        <Sparkles className="h-3.5 w-3.5 text-nova-electric-2" />
        <span className="text-[11px] font-semibold text-white">NOVA Assistant</span>
      </div>

      <div className="flex-1 space-y-3 overflow-hidden p-3">
        <div>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-nova-text-muted">
            Context-aware suggestions
          </p>
          <ul className="space-y-2">
            {suggestions.map((s) => (
              <li
                key={s.title}
                className="rounded-md border border-white/[0.06] bg-white/[0.03] p-2 transition-colors hover:border-nova-electric/25"
              >
                <div className="flex items-start gap-1.5">
                  <Zap className="mt-0.5 h-3 w-3 shrink-0 text-nova-electric-2" />
                  <div>
                    <p className="text-[10px] font-medium text-nova-text-secondary">
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-[9px] leading-snug text-nova-text-muted">
                      {s.detail}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-nova-text-muted">
            Code improvements
          </p>
          <CodeImprovement />
        </div>

        <div>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wide text-nova-text-muted">
            Recent activity
          </p>
          <ul className="space-y-1.5">
            {activity.map((a) => (
              <li
                key={a.text}
                className="flex items-center justify-between text-[9px]"
              >
                <span className="text-nova-text-muted">{a.text}</span>
                <span className="text-nova-text-muted/70">{a.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}

function CodeImprovement() {
  return (
    <div className="flex items-center gap-2 rounded-md border border-nova-electric/20 bg-nova-electric/10 px-2 py-2">
      <CheckCircle2 className="h-3.5 w-3.5 text-nova-light" />
      <p className="text-[10px] text-nova-text-secondary">
        Type-safe return inferred
      </p>
    </div>
  );
}