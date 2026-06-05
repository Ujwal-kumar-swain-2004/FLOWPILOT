import { CalendarRange, CheckCircle2, CircleDot, Plus, TimerReset } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeading } from "@/components/page-heading";
import { Progress } from "@/components/ui/progress";

export function SprintsPage() {
  return (
    <>
      <PageHeading eyebrow="Iteration planning" title="Sprints" description="Shape a realistic commitment and protect the work already in motion." action={<Button><Plus className="size-4" />Plan sprint</Button>} />
      <Card className="overflow-hidden">
        <div className="flex flex-col justify-between gap-5 border-b border-white/[.055] p-6 sm:flex-row">
          <div className="flex gap-4"><span className="grid size-11 place-items-center rounded-xl bg-brand-500/12 text-brand-400"><TimerReset className="size-5" /></span><div><div className="flex items-center gap-2"><h2 className="text-base font-semibold">Sprint 23</h2><span className="rounded-full bg-emerald-400/10 px-2 py-0.5 text-[9px] font-medium text-emerald-400">ACTIVE</span></div><p className="mt-1 text-xs text-zinc-500">Launch readiness and onboarding quality</p></div></div>
          <div className="flex gap-6"><SprintStat label="Capacity" value="40 pts" /><SprintStat label="Committed" value="34 pts" /><SprintStat label="Completed" value="21 pts" /></div>
        </div>
        <div className="grid gap-8 p-6 lg:grid-cols-[1fr_300px]">
          <div><div className="mb-2 flex justify-between text-xs"><span className="text-zinc-500">Sprint progress</span><span className="font-mono text-zinc-300">62%</span></div><Progress value={62} className="h-2" /><div className="mt-8 grid gap-3 sm:grid-cols-3">{[["Todo","3","text-zinc-400"],["In progress","2","text-brand-400"],["Done","5","text-emerald-400"]].map(([label,value,color]) => <div key={label} className="rounded-xl border border-white/[.06] bg-white/[.02] p-4"><p className={`text-2xl font-semibold ${color}`}>{value}</p><p className="mt-1 text-xs text-zinc-600">{label}</p></div>)}</div></div>
          <div className="space-y-4 border-l border-white/[.055] pl-6"><p className="flex items-center gap-2 text-xs text-zinc-400"><CalendarRange className="size-4" />June 2 – June 15</p><p className="flex items-center gap-2 text-xs text-zinc-400"><CircleDot className="size-4" />13 days remaining</p><p className="flex items-center gap-2 text-xs text-emerald-400"><CheckCircle2 className="size-4" />On track</p></div>
        </div>
      </Card>
    </>
  );
}
function SprintStat({ label, value }: { label: string; value: string }) { return <div><p className="font-mono text-sm text-zinc-200">{value}</p><p className="mt-1 text-[9px] uppercase tracking-wider text-zinc-600">{label}</p></div>; }

