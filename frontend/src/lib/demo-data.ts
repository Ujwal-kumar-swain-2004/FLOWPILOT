import type { Goal, Habit, Project, Task, WorkItem } from "@/types";

export const demoTasks: Task[] = [
  { id: "t1", title: "Finalize onboarding flow", description: "Resolve the last two UX review notes", status: "IN_PROGRESS", priority: "HIGH", dueDate: "2026-06-05", focusPosition: 1 },
  { id: "t2", title: "Write launch announcement", status: "TODO", priority: "MEDIUM", dueDate: "2026-06-06", focusPosition: 2 },
  { id: "t3", title: "Fix mobile board drag state", status: "TODO", priority: "URGENT", dueDate: "2026-06-05", focusPosition: 3 },
  { id: "t4", title: "Review API error contracts", status: "TODO", priority: "MEDIUM", dueDate: "2026-06-08" },
  { id: "t5", title: "Archive May research notes", status: "DONE", priority: "LOW", completedAt: "2026-06-04T12:00:00Z" },
];

export const demoGoals: Goal[] = [
  { id: "g1", title: "Ship FlowPilot private beta", description: "Release a stable, useful V1 to the first cohort.", status: "ACTIVE", progress: 72, targetDate: "2026-06-28" },
  { id: "g2", title: "Build a sustainable writing habit", status: "ACTIVE", progress: 46, targetDate: "2026-08-01" },
];

export const demoHabits: Habit[] = [
  { id: "h1", title: "Plan the day", icon: "sun", streak: 12, completedToday: true },
  { id: "h2", title: "Deep work", icon: "focus", streak: 7, completedToday: false },
  { id: "h3", title: "Read 20 minutes", icon: "book", streak: 19, completedToday: true },
];

export const demoProjects: Project[] = [
  { id: "p1", key: "FLW", name: "FlowPilot Web", description: "Core product experience and launch readiness.", status: "ACTIVE", color: "#8b85ff", targetDate: "2026-06-28", progress: 72 },
  { id: "p2", key: "SDK", name: "Java Client SDK", description: "Typed client library and usage examples.", status: "ACTIVE", color: "#3bc7a3", targetDate: "2026-07-12", progress: 43 },
  { id: "p3", key: "SITE", name: "Marketing Site", description: "Positioning, docs, and beta waitlist.", status: "ACTIVE", color: "#f2a65a", targetDate: "2026-06-18", progress: 86 },
];

export const demoWorkItems: WorkItem[] = [
  { id: "w1", projectId: "p1", sequenceNumber: 42, type: "FEATURE", title: "Guided workspace onboarding", status: "TODO", priority: "HIGH", estimatePoints: 5, dueDate: "2026-06-10" },
  { id: "w2", projectId: "p1", sequenceNumber: 47, type: "TASK", title: "Add keyboard command menu", status: "TODO", priority: "MEDIUM", estimatePoints: 3 },
  { id: "w3", projectId: "p1", sequenceNumber: 38, type: "BUG", title: "Board filters reset on refresh", status: "IN_PROGRESS", priority: "URGENT", estimatePoints: 2, dueDate: "2026-06-06" },
  { id: "w4", projectId: "p1", sequenceNumber: 44, type: "FEATURE", title: "Weekly review summary", status: "IN_PROGRESS", priority: "HIGH", estimatePoints: 5 },
  { id: "w5", projectId: "p1", sequenceNumber: 35, type: "TASK", title: "Profile timezone controls", status: "REVIEW", priority: "MEDIUM", estimatePoints: 2 },
  { id: "w6", projectId: "p1", sequenceNumber: 31, type: "BUG", title: "Chart tooltip contrast", status: "DONE", priority: "LOW", estimatePoints: 1 },
  { id: "w7", projectId: "p1", sequenceNumber: 27, type: "FEATURE", title: "Daily Focus reorder", status: "DONE", priority: "HIGH", estimatePoints: 3 },
];

export const completionTrend = [
  { day: "Mon", completed: 4, focus: 63 },
  { day: "Tue", completed: 7, focus: 78 },
  { day: "Wed", completed: 5, focus: 70 },
  { day: "Thu", completed: 9, focus: 88 },
  { day: "Fri", completed: 6, focus: 82 },
  { day: "Sat", completed: 3, focus: 56 },
  { day: "Sun", completed: 8, focus: 84 },
];

export const velocityData = [
  { sprint: "S18", points: 18 },
  { sprint: "S19", points: 24 },
  { sprint: "S20", points: 21 },
  { sprint: "S21", points: 29 },
  { sprint: "S22", points: 27 },
  { sprint: "S23", points: 34 },
];

