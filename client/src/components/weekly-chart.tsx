import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { WeeklyStats } from "@shared/schema";

interface WeeklyChartProps {
  stats: WeeklyStats;
  metric: "checklistItems" | "tasks" | "minutes";
  title: string;
}

export function WeeklyChart({ stats, metric, title }: WeeklyChartProps) {
  const data = stats[metric];
  const maxValue = Math.max(...data, 1);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between gap-1 h-32">
          {stats.dates.map((date, idx) => {
            const value = data[idx];
            const heightPercent = (value / maxValue) * 100;

            return (
              <div key={date} className="flex flex-col items-center flex-1 gap-1">
                <div className="flex-1 flex items-end w-full">
                  <div
                    className="w-full bg-primary rounded-t transition-all duration-300"
                    style={{ height: `${heightPercent}%` }}
                    data-testid={`bar-${metric}-${idx}`}
                  >
                    {value > 0 && (
                      <div className="text-xs text-primary-foreground text-center pt-1">
                        {value}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(date).toLocaleDateString("en-US", { weekday: "short" })}
                </span>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
