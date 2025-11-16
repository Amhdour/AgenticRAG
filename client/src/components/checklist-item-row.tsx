import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, FileText, Trash2 } from "lucide-react";
import type { ChecklistItem } from "@shared/schema";

interface ChecklistItemRowProps {
  item: ChecklistItem;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
}

export function ChecklistItemRow({ item, onToggle, onDelete }: ChecklistItemRowProps) {
  const isCompleted = item.status === "completed";

  return (
    <div
      className={`flex items-start gap-3 py-3 border-b last:border-0 ${
        item.depth > 0 ? `pl-${item.depth * 8}` : ""
      }`}
      style={{ paddingLeft: item.depth > 0 ? `${item.depth * 2}rem` : undefined }}
      data-testid={`checklist-item-${item.id}`}
    >
      <Checkbox
        checked={isCompleted}
        onCheckedChange={(checked) => onToggle(item.id, !!checked)}
        className="mt-0.5"
        data-testid={`checkbox-checklist-${item.id}`}
      />
      <div className="flex-1 min-w-0">
        <p
          className={`text-base ${
            isCompleted ? "line-through text-muted-foreground" : ""
          }`}
          data-testid={`text-checklist-title-${item.id}`}
        >
          {item.title}
        </p>
        <div className="flex flex-wrap gap-3 mt-1 text-xs text-muted-foreground">
          {item.sourcePath && (
            <span className="flex items-center gap-1">
              <FileText className="h-3 w-3" />
              {item.sourcePath}
            </span>
          )}
          {item.estimateMinutes && (
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {item.estimateMinutes} min
            </span>
          )}
          {item.completedAt && (
            <Badge variant="secondary" className="text-xs">
              Completed
            </Badge>
          )}
        </div>
        {item.contextSnippet && (
          <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
            {item.contextSnippet}
          </p>
        )}
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(item.id)}
        data-testid={`button-delete-checklist-${item.id}`}
        className="flex-shrink-0"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
