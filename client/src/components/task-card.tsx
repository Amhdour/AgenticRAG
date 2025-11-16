import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Trash2, Edit } from "lucide-react";
import type { Task } from "@shared/schema";
import { format } from "date-fns";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: string) => void;
}

const statusColors = {
  todo: "secondary",
  in_progress: "default",
  completed: "secondary",
  cancelled: "secondary",
} as const;

export function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  return (
    <Card data-testid={`task-card-${task.id}`} className="hover-elevate">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <h3
              className={`text-lg font-medium ${
                task.status === "completed" ? "line-through text-muted-foreground" : ""
              }`}
              data-testid={`text-task-title-${task.id}`}
            >
              {task.title}
            </h3>
          </div>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              data-testid={`button-edit-task-${task.id}`}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
              data-testid={`button-delete-task-${task.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {task.description && (
          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-3">
          <Badge
            variant={statusColors[task.status as keyof typeof statusColors]}
            data-testid={`badge-task-status-${task.id}`}
          >
            {task.status.replace("_", " ")}
          </Badge>
          {task.tags && task.tags.length > 0 && task.tags.map((tag, idx) => (
            <Badge key={idx} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          {task.estimateMinutes && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {task.estimateMinutes} min
            </span>
          )}
          {task.dueDate && (
            <span className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              {format(new Date(task.dueDate), "MMM d, yyyy")}
            </span>
          )}
        </div>

        {task.status !== "completed" && task.status !== "cancelled" && (
          <div className="flex gap-2 mt-3">
            {task.status === "todo" && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onStatusChange(task.id, "in_progress")}
                data-testid={`button-start-task-${task.id}`}
                className="text-xs"
              >
                Start
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => onStatusChange(task.id, "completed")}
              data-testid={`button-complete-task-${task.id}`}
              className="text-xs"
            >
              Complete
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
