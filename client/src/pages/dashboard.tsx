import { useQuery } from "@tanstack/react-query";
import { ProgressCard } from "@/components/progress-card";
import { WeeklyChart } from "@/components/weekly-chart";
import { CheckSquare, ListTodo, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { DailyProgress, WeeklyStats } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";

export default function Dashboard() {
  const { data: progress, isLoading: progressLoading } = useQuery<DailyProgress>({
    queryKey: ["/api/progress/today"],
  });

  const { data: stats, isLoading: statsLoading } = useQuery<WeeklyStats>({
    queryKey: ["/api/progress/weekly"],
  });

  if (progressLoading || statsLoading) {
    return (
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 space-y-8">
          <div>
            <Skeleton className="h-10 w-64 mb-2" />
            <Skeleton className="h-6 w-96" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
            <Skeleton className="h-40" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">
            Dashboard
          </h1>
          <p className="text-muted-foreground">
            Track your learning progress and stay on top of your goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ProgressCard
            title="Checklist Items"
            icon={CheckSquare}
            current={progress?.progress.checklistItems.current || 0}
            target={progress?.progress.checklistItems.target || 0}
            unit="items completed today"
          />
          <ProgressCard
            title="Tasks"
            icon={ListTodo}
            current={progress?.progress.tasks.current || 0}
            target={progress?.progress.tasks.target || 0}
            unit="tasks completed today"
          />
          <ProgressCard
            title="Study Time"
            icon={Clock}
            current={progress?.progress.minutes.current || 0}
            target={progress?.progress.minutes.target || 0}
            unit="minutes studied today"
          />
        </div>

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <WeeklyChart
              stats={stats}
              metric="checklistItems"
              title="Weekly Checklist Progress"
            />
            <WeeklyChart
              stats={stats}
              metric="tasks"
              title="Weekly Tasks Completed"
            />
          </div>
        )}

        <Card data-testid="card-quick-stats">
          <CardHeader>
            <CardTitle className="text-lg">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div data-testid="stat-checklist-completed">
                <div className="text-2xl font-bold text-primary" data-testid="text-checklist-total">
                  {progress?.checklistItemsCompleted || 0}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Items Completed Today
                </div>
              </div>
              <div data-testid="stat-tasks-completed">
                <div className="text-2xl font-bold text-primary" data-testid="text-tasks-total">
                  {progress?.tasksCompleted || 0}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Tasks Completed Today
                </div>
              </div>
              <div data-testid="stat-minutes-studied">
                <div className="text-2xl font-bold text-primary" data-testid="text-minutes-total">
                  {progress?.minutesStudied || 0}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Minutes Studied Today
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
