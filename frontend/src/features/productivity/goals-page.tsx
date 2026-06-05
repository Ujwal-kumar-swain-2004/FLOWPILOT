import { BookOpen, CheckCircle2, Flame, Focus, Plus, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeading } from "@/components/page-heading";
import { Progress } from "@/components/ui/progress";
import { demoGoals, demoHabits } from "@/lib/demo-data";
import { formatShortDate } from "@/lib/utils";

const habitIcons = { sun: Sun, focus: Focus, book: BookOpen };
export function GoalsPage() {
  return (
    <>
      <PageHeading eyebrow="Long-term momentum" title="Goals & habits"
        description="Connect the small actions you repeat with the outcomes you want to reach."
        action={<Button><Plus className="size-4" />New goal</Button>} />
      <div className="grid gap-5 xl:grid-cols-[1.2fr_.8fr]">
        <section>
          <h2 className="mb-3 text-sm font-semibold">Active goals</h2>
          <div className="space-y-3">
            {demoGoals.map((goal) => (
              <Card key={goal.id} className="p-5">
                <div className="flex items-start justify-between gap-4"><div><h3 className="text-sm font-semibold">{goal.title}</h3><p className="mt-2 text-xs leading-5 text-zinc-500">{goal.description}</p></div><span className="rounded-lg bg-brand-500/10 px-2 py-1 font-mono text-[10px] text-brand-400">{goal.progress}%</span></div>
                <Progress value={goal.progress} className="mt-5" />
                <p className="mt-3 text-[10px] text-zinc-600">Target {formatShortDate(goal.targetDate)}</p>
              </Card>
            ))}
          </div>
        </section>
        <section>
          <h2 className="mb-3 text-sm font-semibold">Daily habits</h2>
          <Card className="p-3">
            {demoHabits.map((habit) => {
              const Icon = habitIcons[habit.icon as keyof typeof habitIcons] ?? Sun;
              return <div key={habit.id} className="flex items-center gap-3 rounded-xl p-3 hover:bg-white/[.025]"><span className="grid size-9 place-items-center rounded-xl bg-white/[.045] text-zinc-400"><Icon className="size-4" /></span><div className="flex-1"><p className="text-sm text-zinc-300">{habit.title}</p><p className="mt-1 flex items-center gap-1 text-[10px] text-zinc-600"><Flame className="size-3 text-orange-400" />{habit.streak} day streak</p></div>{habit.completedToday ? <CheckCircle2 className="size-5 text-emerald-400" /> : <button className="size-5 rounded-full border border-white/15" aria-label={`Complete ${habit.title}`} />}</div>;
            })}
          </Card>
        </section>
      </div>
    </>
  );
}

