export type User = {
  id: string;
  email: string;
  displayName: string;
  timezone: string;
};

export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type TaskStatus = "TODO" | "IN_PROGRESS" | "DONE";

export type Task = {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  focusPosition?: number;
  completedAt?: string;
};

export type Goal = {
  id: string;
  title: string;
  description?: string;
  status: string;
  progress: number;
  targetDate?: string;
};

export type Habit = {
  id: string;
  title: string;
  icon: string;
  streak: number;
  completedToday: boolean;
};

export type Project = {
  id: string;
  key: string;
  name: string;
  description: string;
  status: string;
  color: string;
  targetDate: string;
  progress: number;
};

export type WorkItemStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";
export type WorkItem = {
  id: string;
  projectId: string;
  sequenceNumber: number;
  type: "EPIC" | "FEATURE" | "TASK" | "BUG";
  title: string;
  description?: string;
  status: WorkItemStatus;
  priority: Priority;
  estimatePoints?: number;
  dueDate?: string;
};

