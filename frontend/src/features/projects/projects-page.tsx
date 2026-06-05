import { ArrowUpRight, Calendar, FolderKanban, MoreHorizontal, Plus, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeading } from "@/components/page-heading";
import { Progress } from "@/components/ui/progress";
import { demoProjects } from "@/lib/demo-data";
import { formatShortDate } from "@/lib/utils";

export function ProjectsPage() {
  return (
    <>
      <PageHeading eyebrow="Project execution" title="Projects"
        description="Keep scope, momentum, and delivery risk visible across everything you are shipping."
        action={<Button><Plus className="size-4" />New project</Button>} />
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Metric label="Active projects" value="3" detail="Across 2 focus areas" />
        <Metric label="Open work" value="24" detail="8 due this week" />
        <Metric label="Average velocity" value="28" detail="+14% across 4 sprints" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {demoProjects.map((project) => (
          <Card key={project.id} className="group p-5 transition-all hover:-translate-y-0.5 hover:border-white/[.12]">
            <div className="flex items-start justify-between">
              <span className="grid size-10 place-items-center rounded-xl" style={{ background: `${project.color}18`, color: project.color }}><FolderKanban className="size-5" /></span>
              <button className="text-zinc-600 hover:text-zinc-300"><MoreHorizontal className="size-4" /></button>
            </div>
            <div className="mt-5 flex items-center justify-between">
              <div><p className="font-mono text-[10px] text-zinc-600">{project.key}</p><h2 className="mt-1 text-base font-semibold">{project.name}</h2></div>
              <ArrowUpRight className="size-4 text-zinc-700 group-hover:text-zinc-300" />
            </div>
            <p className="mt-3 min-h-10 text-xs leading-5 text-zinc-500">{project.description}</p>
            <div className="mt-6 flex items-center justify-between text-[11px]"><span className="text-zinc-600">Project completion</span><span className="font-mono text-zinc-300">{project.progress}%</span></div>
            <Progress value={project.progress} className="mt-2" />
            <div className="mt-5 flex items-center justify-between border-t border-white/[.055] pt-4 text-[10px] text-zinc-600">
              <span className="flex items-center gap-1.5"><Calendar className="size-3" />{formatShortDate(project.targetDate)}</span>
              <span className="flex items-center gap-1.5"><Users className="size-3" />Personal</span>
            </div>
          </Card>
        ))}
        <button className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-white/[.09] text-zinc-600 transition-colors hover:border-brand-400/30 hover:bg-brand-500/[.025] hover:text-brand-400">
          <span className="grid size-10 place-items-center rounded-full border border-current"><Plus className="size-4" /></span>
          <span className="mt-3 text-sm font-medium">Create a project</span>
          <span className="mt-1 text-xs opacity-70">Start from scratch or a template</span>
        </button>
      </div>
    </>
  );
}

function Metric({ label, value, detail }: { label: string; value: string; detail: string }) {
  return <Card className="p-4"><p className="text-xs text-zinc-600">{label}</p><div className="mt-2 flex items-end justify-between"><span className="text-2xl font-semibold">{value}</span><span className="text-[10px] text-zinc-600">{detail}</span></div></Card>;
}

