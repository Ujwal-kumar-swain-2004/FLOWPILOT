import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { AuthPage } from "@/features/auth/auth-page";
import { useAuth } from "@/features/auth/auth-context";

const DashboardPage = lazy(() => import("@/features/dashboard/dashboard-page").then((module) => ({ default: module.DashboardPage })));
const MyDayPage = lazy(() => import("@/features/productivity/my-day-page").then((module) => ({ default: module.MyDayPage })));
const ProjectsPage = lazy(() => import("@/features/projects/projects-page").then((module) => ({ default: module.ProjectsPage })));
const BoardPage = lazy(() => import("@/features/projects/board-page").then((module) => ({ default: module.BoardPage })));
const SprintsPage = lazy(() => import("@/features/projects/sprints-page").then((module) => ({ default: module.SprintsPage })));
const GoalsPage = lazy(() => import("@/features/productivity/goals-page").then((module) => ({ default: module.GoalsPage })));
const AnalyticsPage = lazy(() => import("@/features/analytics/analytics-page").then((module) => ({ default: module.AnalyticsPage })));

export function App() {
  const { user } = useAuth();
  if (!user) return <AuthPage />;
  return (
    <AppShell>
      <Suspense fallback={<RouteSkeleton />}>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/my-day" element={<MyDayPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/board" element={<BoardPage />} />
          <Route path="/sprints" element={<SprintsPage />} />
          <Route path="/goals" element={<GoalsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AppShell>
  );
}

function RouteSkeleton() {
  return <div className="animate-pulse space-y-5"><div className="h-8 w-52 rounded-lg bg-white/[.05]" /><div className="h-4 w-80 rounded bg-white/[.035]" /><div className="grid gap-4 md:grid-cols-3">{[1, 2, 3].map((item) => <div key={item} className="h-44 rounded-2xl bg-white/[.035]" />)}</div></div>;
}
