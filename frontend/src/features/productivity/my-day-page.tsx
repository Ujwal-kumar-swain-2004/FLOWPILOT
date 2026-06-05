import { Check, CirclePlus, Clock3, GripVertical, Plus, Target } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeading } from "@/components/page-heading";
import { demoTasks } from "@/lib/demo-data";
import { cn, formatShortDate } from "@/lib/utils";

export function MyDayPage() {
  const [tasks, setTasks] = useState(demoTasks);
  const [draft, setDraft] = useState("");
  function addTask() {
    if (!draft.trim()) return;
    setTasks((items) => [...items, { id: crypto.randomUUID(), title: draft, status: "TODO", priority: "MEDIUM" }]);
    setDraft("");
  }
  function toggle(id: string) {
    setTasks((items) => items.map((task) => task.id === id ? { ...task, status: task.status === "DONE" ? "TODO" : "DONE" } : task));
  }
  const focus = tasks.filter((task) => task.focusPosition);
  return (
    <>
      <PageHeading eyebrow="Personal productivity" title="My Day"
        description="Choose your outcomes, clear the noise, and finish with intention."
        action={<Button><Target className="size-4" />Refine focus</Button>} />
      <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
        <section>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-semibold">Today’s focus</h2><span className="font-mono text-[10px] text-zinc-600">TOP 3</span></div>
          <Card className="divide-y divide-white/[.055] overflow-hidden">
            {focus.map((task, index) => (
              <div key={task.id} className="group flex items-center gap-3 p-4">
                <GripVertical className="size-4 text-zinc-700" />
                <span className="grid size-7 place-items-center rounded-lg bg-brand-500/10 font-mono text-[11px] text-brand-400">0{index + 1}</span>
                <button onClick={() => toggle(task.id)} className={cn("grid size-5 place-items-center rounded-full border", task.status === "DONE" ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-400" : "border-white/15 text-transparent")}><Check className="size-3" /></button>
                <span className={cn("flex-1 text-sm", task.status === "DONE" && "text-zinc-600 line-through")}>{task.title}</span>
                <span className="flex items-center gap-1 text-[10px] text-zinc-600"><Clock3 className="size-3" />{formatShortDate(task.dueDate)}</span>
              </div>
            ))}
          </Card>
          <div className="mb-3 mt-8 flex items-center justify-between"><h2 className="text-sm font-semibold">Task inbox</h2><span className="text-xs text-zinc-600">{tasks.filter((t) => !t.focusPosition).length} tasks</span></div>
          <Card className="p-3">
            <div className="flex gap-2 border-b border-white/[.055] pb-3">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addTask()}
                placeholder="Capture a task..." className="h-10 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-zinc-700" />
              <Button size="icon" onClick={addTask} aria-label="Add task"><Plus className="size-4" /></Button>
            </div>
            <div className="mt-2 divide-y divide-white/[.045]">
              {tasks.filter((task) => !task.focusPosition).map((task) => (
                <button key={task.id} onClick={() => toggle(task.id)} className="flex w-full items-center gap-3 px-2 py-3 text-left hover:bg-white/[.02]">
                  <span className={cn("grid size-5 place-items-center rounded-full border", task.status === "DONE" ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-400" : "border-white/15 text-transparent")}><Check className="size-3" /></span>
                  <span className={cn("flex-1 text-sm text-zinc-300", task.status === "DONE" && "text-zinc-600 line-through")}>{task.title}</span>
                  <span className={cn("size-1.5 rounded-full", task.priority === "LOW" ? "bg-zinc-600" : task.priority === "URGENT" ? "bg-rose-400" : "bg-amber-400")} />
                </button>
              ))}
            </div>
          </Card>
        </section>
        <aside>
          <div className="mb-3 flex items-center justify-between"><h2 className="text-sm font-semibold">Schedule</h2><button className="text-xs text-brand-400">Today</button></div>
          <Card className="p-5">
            {["09:00  Planning & inbox", "10:00  Deep work block", "13:30  Product review", "15:00  Deep work block"].map((slot, index) => (
              <div key={slot} className="flex gap-4 border-l border-white/[.07] pb-7 pl-4 last:pb-0">
                <span className={cn("mt-1 size-2 -translate-x-[21px] rounded-full ring-4 ring-[#101116]", index === 1 ? "bg-brand-400" : "bg-zinc-700")} />
                <div><p className="text-xs text-zinc-300">{slot.slice(6)}</p><p className="mt-1 font-mono text-[10px] text-zinc-600">{slot.slice(0, 5)}</p></div>
              </div>
            ))}
            <Button variant="secondary" className="mt-6 w-full"><CirclePlus className="size-4" />Add time block</Button>
          </Card>
        </aside>
      </div>
    </>
  );
}

