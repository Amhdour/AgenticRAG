import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { LucideIcon } from "lucide-react";

interface ProgressCardProps {
  title: string;
  icon: LucideIcon;
  current: number;
  target: number;
  unit: string;
}

export function ProgressCard({ title, icon: Icon, current, target, unit }: ProgressCardProps) {
  const percentage = target > 0 ? Math.round((current / target) * 100) : 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold" data-testid={`text-${title.toLowerCase().replace(/\s/g, '-')}-progress`}>
          {current} / {target}
        </div>
        <p className="text-xs text-muted-foreground mt-1">{unit}</p>
        <Progress value={percentage} className="mt-3 h-2" data-testid={`progress-${title.toLowerCase().replace(/\s/g, '-')}`} />
        <div className="flex justify-between mt-1">
          <span className="text-xs text-muted-foreground">{percentage}% complete</span>
        </div>
      </CardContent>
    </Card>
  );
}
