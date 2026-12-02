import type { ReactNode } from "react";

function CodeLine({
  n,
  children,
}: {
  n: number;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3 font-mono text-[11px] leading-[1.65] sm:text-xs">
      <span className="w-5 shrink-0 select-none text-right text-nova-text-muted/60">
        {n}
      </span>
      <span className="min-w-0 flex-1 whitespace-pre">{children}</span>
    </div>
  );
}

export function CodeEditor() {
  return (
    <div className="flex-1 overflow-hidden p-3 sm:p-4">
      <div className="mb-3 flex items-center gap-1 border-b border-white/[0.06] pb-2">
        <span className="rounded-t bg-nova-electric/15 px-3 py-1.5 text-[10px] font-medium text-nova-light border border-nova-electric/30 border-b-0 sm:text-[11px]">
          orchestrator.ts
        </span>
        <span className="px-3 py-1.5 text-[10px] text-nova-text-muted sm:text-[11px]">
          types.ts
        </span>
        <span className="px-3 py-1.5 text-[10px] text-nova-text-muted sm:text-[11px]">
          workspace.config.ts
        </span>
      </div>

      <div className="space-y-0.5">
        <CodeLine n={1}>
          <span className="text-nova-light">import</span>
          <span className="text-white"> {"{ NovaClient }"} </span>
          <span className="text-nova-light">from</span>
          <span className="text-nova-light-2"> &apos;@nova/sdk&apos;</span>
          <span className="text-white">;</span>
        </CodeLine>
        <CodeLine n={2}>{""}</CodeLine>
        <CodeLine n={3}>
          <span className="text-nova-light">export async function</span>
          <span className="text-nova-electric-3"> syncWorkspace</span>
          <span className="text-nova-text-secondary">(projectId: </span>
          <span className="text-nova-electric-2">string</span>
          <span className="text-nova-text-secondary">) {"{"}</span>
        </CodeLine>
        <CodeLine n={4}>
          <span className="text-white"> {"  "}const client = </span>
          <span className="text-nova-light">new</span>
          <span className="text-nova-electric-3"> NovaClient</span>
          <span className="text-white">();</span>
        </CodeLine>
        <CodeLine n={5}>
          <span className="text-white"> {"  "}const context = </span>
          <span className="text-nova-light">await</span>
          <span className="text-white"> client.</span>
          <span className="text-nova-electric-3">loadContext</span>
          <span className="text-white">(projectId);</span>
        </CodeLine>
        <CodeLine n={6}>
          <span className="text-white"> {"  "}</span>
          <span className="text-nova-light">return</span>
          <span className="text-white"> context.</span>
          <span className="text-nova-electric-3">mergeWithCodebase</span>
          <span className="text-white">();</span>
        </CodeLine>
        <CodeLine n={7}>
          <span className="text-nova-text-secondary">{"}"}</span>
        </CodeLine>
      </div>
    </div>
  );
}