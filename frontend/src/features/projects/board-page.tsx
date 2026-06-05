import { Bug, ChevronDown, CircleDot, Filter, Plus, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";
import { demoWorkItems } from "@/lib/demo-data";
import { cn, formatShortDate } from "@/lib/utils";
import type { WorkItem, WorkItemStatus } from "@/types";

const columns: { status: WorkItemStatus; label: string; color: string }[] = [
  { status: "TODO", label: "Todo", color: "bg-zinc-500" },
  { status: "IN_PROGRESS", label: "In progress", color: "bg-brand-400" },
  { status: "REVIEW", label: "Review", color: "bg-amber-400" },
  { status: "DONE", label: "Done", color: "bg-emerald-400" },
];

export function BoardPage() {
  const [items, setItems] = useState(demoWorkItems);
  function advance(item: WorkItem) {
    const index = columns.findIndex((column) => column.status === item.status);
    if (index === columns.length - 1) return;
    setItems((all) => all.map((entry) => entry.id === item.id ? { ...entry, status: columns[index + 1].status } : entry));
  }
  return (
    <>
      <PageHeading eyebrow="FlowPilot Web / Sprint 23" title="Execution board"
        description="Launch readiness · June 2–15"
        action={<Button><Plus className="size-4" />Add work item</Button>} />
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="flex h-9 min-w-56 items-center gap-2 rounded-xl border border-white/[.07] bg-white/[.025] px-3 text-xs text-zinc-600"><Search className="size-3.5" />Filter work items...</div>
        <Button variant="secondary" size="sm"><Filter className="size-3.5" />Filter</Button>
        <Button variant="secondary" size="sm">Assignee <ChevronDown className="size-3" /></Button>
        <span className="ml-auto hidden items-center gap-2 text-xs text-zinc-600 sm:flex"><Sparkles className="size-3.5 text-brand-400" />34 / 40 points planned</span>
      </div>
      <div className="grid min-w-[1050px] grid-cols-4 gap-3 overflow-x-auto pb-6">
        {columns.map((column) => {
          const columnItems = items.filter((item) => item.status === column.status);
          const points = columnItems.reduce((sum, item) => sum + (item.estimatePoints ?? 0), 0);
          return (
            <section key={column.status} className="rounded-2xl border border-white/[.055] bg-white/[.018] p-2.5">
              <div className="flex items-center gap-2 px-2 py-2">
                <span className={cn("size-2 rounded-full", column.color)} />
                <h2 className="text-xs font-medium text-zinc-300">{column.label}</h2>
                <span className="rounded-md bg-white/[.05] px-1.5 py-0.5 font-mono text-[9px] text-zinc-600">{columnItems.length}</span>
                <span className="ml-auto font-mono text-[9px] text-zinc-700">{points} pts</span>
              </div>
              <div className="mt-1 min-h-[540px] space-y-2">
                {columnItems.map((item) => (
                  <article key={item.id} className="group rounded-xl border border-white/[.07] bg-[#121318] p-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-white/[.13] hover:shadow-xl">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-600">
                        {item.type === "BUG" ? <Bug className="size-3 text-rose-400" /> : <CircleDot className="size-3 text-brand-400" />}
                        FLW-{item.sequenceNumber}
                      </span>
                      <span className={cn("size-1.5 rounded-full", item.priority === "URGENT" ? "bg-rose-400" : item.priority === "HIGH" ? "bg-amber-400" : "bg-sky-400")} />
                    </div>
                    <h3 className="mt-3 text-[13px] font-medium leading-5 text-zinc-200">{item.title}</h3>
                    <div className="mt-4 flex items-center">
                      {item.dueDate && <span className="text-[9px] text-zinc-600">{formatShortDate(item.dueDate)}</span>}
                      <button onClick={() => advance(item)} disabled={item.status === "DONE"} title="Move to next status"
                        className="ml-auto rounded-md border border-white/[.07] px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 hover:bg-white/[.05] disabled:cursor-default">
                        {item.estimatePoints ?? "–"} pts
                      </button>
                    </div>
                  </article>
                ))}
                <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs text-zinc-700 hover:bg-white/[.025] hover:text-zinc-400"><Plus className="size-3.5" />Add item</button>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}

