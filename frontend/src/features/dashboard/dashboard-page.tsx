import { motion } from "framer-motion";
import {
  ArrowUpRight, CalendarDays, Check, CheckCircle2, Circle, Clock3,
  Flame, FolderKanban, MoreHorizontal, MoveRight, Sparkles, Target,
} from "lucide-react";
import { useState } from "react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { completionTrend, demoHabits, demoProjects, demoTasks } from "@/lib/demo-data";
import { cn, formatShortDate } from "@/lib/utils";
import { useAuth } from "@/features/auth/auth-context";

const stagger = { hidden: {}, show: { transition: { staggerChildren: .06 } } };
const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } };

export function DashboardPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(demoTasks);
  const [habits, setHabits] = useState(demoHabits);
  const firstName = user?.displayName.split(" ")[0] ?? "there";

  function toggleTask(id: string) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, status: task.status === "DONE" ? "TODO" : "DONE" } : task));
  }

  return (
    <>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-zinc-500">
            <CalendarDays className="size-3.5" />
            Friday, June 5
          </div>
          <h1 className="text-2xl font-semibold tracking-[-.035em] text-white sm:text-3xl">
            Good evening, {firstName}.
          </h1>
          <p className="mt-2 text-sm text-zinc-500">Three meaningful outcomes. One clear day.</p>
        </div>
        <Button><Sparkles className="size-4" />Plan my day</Button>
      </div>

      <motion.div variants={stagger} initial="hidden" animate="show" className="grid gap-4 xl:grid-cols-12">
        <motion.div variants={item} className="xl:col-span-8">
          <Card className="h-full overflow-hidden">
            <CardHeader className="border-b border-white/[.055]">
              <div>
                <div className="flex items-center gap-2">
                  <span className="grid size-7 place-items-center rounded-lg bg-brand-500/12 text-brand-400"><Target className="size-4" /></span>
                  <CardTitle>Daily Focus</CardTitle>
                </div>
                <p className="mt-2 text-xs text-zinc-600">Your three outcomes for today</p>
              </div>
              <span className="rounded-full bg-brand-500/10 px-2.5 py-1 font-mono text-[10px] text-brand-400">
                {tasks.filter((task) => task.focusPosition && task.status === "DONE").length}/3 done
              </span>
            </CardHeader>
            <div className="divide-y divide-white/[.055]">
              {tasks.filter((task) => task.focusPosition).sort((a, b) => a.focusPosition! - b.focusPosition!).map((task) => (
                <button key={task.id} onClick={() => toggleTask(task.id)}
                  className="group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[.022]">
                  <span className="font-mono text-xs text-zinc-700">0{task.focusPosition}</span>
                  <span className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full border transition-colors",
                    task.status === "DONE" ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-400" : "border-white/15 text-transparent group-hover:border-brand-400/50",
                  )}><Check className="size-3.5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className={cn("block truncate text-sm font-medium", task.status === "DONE" && "text-zinc-600 line-through")}>{task.title}</span>
                    <span className="mt-1 flex items-center gap-2 text-[11px] text-zinc-600">
                      <span className={cn("size-1.5 rounded-full", task.priority === "URGENT" ? "bg-rose-400" : task.priority === "HIGH" ? "bg-amber-400" : "bg-sky-400")} />
                      {task.priority.toLowerCase()} priority
                      {task.dueDate && <><span>·</span><Clock3 className="size-3" />{formatShortDate(task.dueDate)}</>}
                    </span>
                  </span>
                  <MoveRight className="size-4 text-zinc-700 opacity-0 transition-all group-hover:translate-x-1 group-hover:text-zinc-400 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div variants={item} className="xl:col-span-4">
          <Card className="relative h-full overflow-hidden">
            <div className="absolute right-0 top-0 size-40 rounded-full bg-brand-500/10 blur-[60px]" />
            <CardHeader><CardTitle>Productivity score</CardTitle><MoreHorizontal className="size-4 text-zinc-600" /></CardHeader>
            <CardContent className="relative">
              <div className="flex items-end gap-3">
                <span className="text-6xl font-semibold tracking-[-.06em] text-white">84</span>
                <span className="mb-2 flex items-center text-xs font-medium text-emerald-400"><ArrowUpRight className="size-3.5" />12%</span>
              </div>
              <p className="mt-2 text-xs text-zinc-500">Excellent momentum this week</p>
              <div className="mt-7 space-y-4">
                <ScoreRow label="Focus" value={88} color="bg-brand-400" />
                <ScoreRow label="Consistency" value={76} color="bg-cyan-400" />
                <ScoreRow label="Delivery" value={91} color="bg-emerald-400" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="xl:col-span-7">
          <Card>
            <CardHeader>
              <div><CardTitle>Weekly performance</CardTitle><p className="mt-1.5 text-xs text-zinc-600">Tasks completed and focus quality</p></div>
              <button className="rounded-lg border border-white/[.07] px-2.5 py-1.5 text-[11px] text-zinc-500">Last 7 days</button>
            </CardHeader>
            <CardContent className="h-[230px] pl-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={completionTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="completion" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b85ff" stopOpacity={.28} />
                      <stop offset="100%" stopColor="#8b85ff" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="rgba(255,255,255,.045)" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#15161b", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="completed" stroke="#8b85ff" strokeWidth={2} fill="url(#completion)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="xl:col-span-5">
          <Card className="h-full">
            <CardHeader><div><CardTitle>Habit pulse</CardTitle><p className="mt-1.5 text-xs text-zinc-600">Keep the chain moving</p></div><Flame className="size-4 text-orange-400" /></CardHeader>
            <CardContent className="space-y-2">
              {habits.map((habit) => (
                <button key={habit.id} onClick={() => setHabits((all) => all.map((entry) => entry.id === habit.id ? { ...entry, completedToday: !entry.completedToday } : entry))}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent px-2 py-2.5 text-left hover:border-white/[.055] hover:bg-white/[.025]">
                  {habit.completedToday ? <CheckCircle2 className="size-5 text-emerald-400" /> : <Circle className="size-5 text-zinc-700" />}
                  <span className="flex-1 text-sm text-zinc-300">{habit.title}</span>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-zinc-600"><Flame className="size-3 text-orange-400/70" />{habit.streak}d</span>
                </button>
              ))}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item} className="xl:col-span-12">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Active projects</h2>
            <button className="text-xs text-zinc-500 hover:text-zinc-200">View all</button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {demoProjects.map((project) => (
              <Card key={project.id} className="group p-5 transition-transform hover:-translate-y-0.5">
                <div className="flex items-start justify-between">
                  <span className="grid size-9 place-items-center rounded-xl" style={{ backgroundColor: `${project.color}18`, color: project.color }}><FolderKanban className="size-4" /></span>
                  <ArrowUpRight className="size-4 text-zinc-700 transition-colors group-hover:text-zinc-300" />
                </div>
                <h3 className="mt-5 text-sm font-semibold">{project.name}</h3>
                <p className="mt-1 font-mono text-[10px] text-zinc-600">{project.key} · Due {formatShortDate(project.targetDate)}</p>
                <div className="mt-5 flex items-center justify-between text-[11px]"><span className="text-zinc-600">Progress</span><span className="font-mono text-zinc-400">{project.progress}%</span></div>
                <Progress value={project.progress} className="mt-2" indicatorClassName="" />
              </Card>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}

function ScoreRow({ label, value, color }: { label: string; value: number; color: string }) {
  return <div><div className="mb-2 flex justify-between text-[11px]"><span className="text-zinc-500">{label}</span><span className="font-mono text-zinc-400">{value}</span></div><Progress value={value} indicatorClassName={color} /></div>;
}

