import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Goal } from "@shared/schema";

interface GoalWidgetProps {
  goal: Goal;
  current: number;
}

const metricLabels: Record<string, string> = {
  checklist_items: "Checklist Items",
  tasks: "Tasks",
  minutes: "Minutes",
};

export function GoalWidget({ goal, current }: GoalWidgetProps) {
  const percentage = goal.target > 0 ? Math.round((current / goal.target) * 100) : 0;
  const isComplete = current >= goal.target;

  return (
    <Card data-testid={`goal-widget-${goal.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base">
            {metricLabels[goal.metric] || goal.metric}
          </CardTitle>
          <Badge variant={isComplete ? "default" : "secondary"} className="text-xs">
            {goal.period}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium" data-testid={`text-goal-progress-${goal.id}`}>
              {current} / {goal.target}
            </span>
          </div>
          <Progress value={percentage} className="h-2" data-testid={`progress-goal-${goal.id}`} />
          <div className="text-xs text-muted-foreground text-right">
            {percentage}% complete
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
