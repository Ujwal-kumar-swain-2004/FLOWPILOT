import { ArrowUpRight, CalendarRange, CheckCircle2, Gauge, Target, TrendingUp } from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeading } from "@/components/page-heading";
import { completionTrend, velocityData } from "@/lib/demo-data";

export function AnalyticsPage() {
  return (
    <>
      <PageHeading eyebrow="Performance intelligence" title="Analytics"
        description="Understand your consistency and delivery pace without turning work into surveillance."
        action={<Button variant="secondary"><CalendarRange className="size-4" />Last 30 days</Button>} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Stat icon={Gauge} label="Productivity score" value="84" change="+12%" />
        <Stat icon={CheckCircle2} label="Completed work" value="46" change="+8" />
        <Stat icon={TrendingUp} label="Sprint velocity" value="34" change="+18%" />
        <Stat icon={Target} label="Goal completion" value="68%" change="+6%" />
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-2">
        <ChartCard title="Task completion trend" subtitle="Completed outcomes by day">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={completionTrend} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <defs><linearGradient id="analyticsArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b85ff" stopOpacity=".28" /><stop offset="1" stopColor="#8b85ff" stopOpacity="0" /></linearGradient></defs>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,.045)" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="completed" stroke="#8b85ff" strokeWidth={2} fill="url(#analyticsArea)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Project velocity" subtitle="Story points completed by sprint">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={velocityData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid vertical={false} stroke="rgba(255,255,255,.045)" />
              <XAxis dataKey="sprint" axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#52525b", fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="points" fill="#3bc7a3" radius={[5, 5, 0, 0]} maxBarSize={34} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card className="xl:col-span-2">
          <CardHeader><div><CardTitle>Productivity heatmap</CardTitle><p className="mt-1.5 text-xs text-zinc-600">Your meaningful activity over the last 12 weeks</p></div><span className="text-[10px] text-zinc-600">Less&nbsp; ▪ ▪ ▪ ▪ &nbsp;More</span></CardHeader>
          <CardContent className="overflow-x-auto">
            <div className="grid min-w-[720px] grid-flow-col grid-rows-7 gap-1.5">
              {Array.from({ length: 84 }).map((_, index) => {
                const level = (index * 7 + index % 5) % 5;
                const colors = ["bg-white/[.035]", "bg-brand-500/15", "bg-brand-500/30", "bg-brand-500/55", "bg-brand-400"];
                return <span key={index} className={`aspect-square rounded-[3px] ${colors[level]}`} title={`${level * 2} completed items`} />;
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}

const tooltipStyle = { background: "#15161b", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12, fontSize: 12 };
function Stat({ icon: Icon, label, value, change }: { icon: typeof Gauge; label: string; value: string; change: string }) {
  return <Card className="p-4"><div className="flex items-center justify-between"><span className="grid size-8 place-items-center rounded-lg bg-white/[.045] text-zinc-400"><Icon className="size-4" /></span><span className="flex items-center text-[10px] text-emerald-400"><ArrowUpRight className="size-3" />{change}</span></div><p className="mt-5 text-2xl font-semibold">{value}</p><p className="mt-1 text-xs text-zinc-600">{label}</p></Card>;
}
function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return <Card><CardHeader><div><CardTitle>{title}</CardTitle><p className="mt-1.5 text-xs text-zinc-600">{subtitle}</p></div></CardHeader><CardContent className="h-[280px] pl-1">{children}</CardContent></Card>;
}

