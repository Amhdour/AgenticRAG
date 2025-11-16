import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ChecklistItemRow } from "@/components/checklist-item-row";
import { Plus, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertChecklistItemSchema, type ChecklistItem, type InsertChecklistItem } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Checklists() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { toast } = useToast();

  const { data: items, isLoading } = useQuery<ChecklistItem[]>({
    queryKey: ["/api/checklist"],
  });

  const form = useForm<InsertChecklistItem>({
    resolver: zodResolver(insertChecklistItemSchema),
    defaultValues: {
      title: "",
      depth: 0,
      status: "pending",
      estimateMinutes: undefined,
      contextSnippet: "",
      sourcePath: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertChecklistItem) => {
      return await apiRequest("POST", "/api/checklist", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/checklist"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/today"] });
      toast({ title: "Checklist item added" });
      setIsAddOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to add item", variant: "destructive" });
    },
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ id, completed }: { id: string; completed: boolean }) => {
      return await apiRequest("POST", `/api/checklist/${id}/complete`, { completed });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/checklist"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/today"] });
      queryClient.invalidateQueries({ queryKey: ["/api/progress/weekly"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/checklist/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/checklist"] });
      toast({ title: "Item deleted" });
    },
    onError: () => {
      toast({ title: "Failed to delete item", variant: "destructive" });
    },
  });

  const onSubmit = (data: InsertChecklistItem) => {
    createMutation.mutate(data);
  };

  const completedCount = items?.filter((item) => item.status === "completed").length || 0;
  const totalCount = items?.length || 0;

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-5xl mx-auto p-8 space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">
              Checklists
            </h1>
            <p className="text-muted-foreground">
              Track your learning progress item by item
            </p>
          </div>
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-add-checklist">
                <Plus className="h-4 w-4 mr-2" />
                Add Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Checklist Item</DialogTitle>
              </DialogHeader>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-checklist-title">Title</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Learn gradient descent"
                            data-testid="input-checklist-title"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="depth"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-checklist-depth">Depth Level</FormLabel>
                        <Select
                          onValueChange={(value) => field.onChange(parseInt(value))}
                          defaultValue={String(field.value)}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-checklist-depth">
                              <SelectValue placeholder="Select depth" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="0" data-testid="option-depth-0">Level 0 (Main)</SelectItem>
                            <SelectItem value="1" data-testid="option-depth-1">Level 1 (Sub-item)</SelectItem>
                            <SelectItem value="2" data-testid="option-depth-2">Level 2 (Nested)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="estimateMinutes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel data-testid="label-checklist-minutes">Estimated Minutes (Optional)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="number"
                            placeholder="30"
                            value={field.value || ""}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                            data-testid="input-checklist-minutes"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddOpen(false)}
                      data-testid="button-cancel-checklist"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={createMutation.isPending}
                      data-testid="button-submit-checklist"
                    >
                      {createMutation.isPending ? "Adding..." : "Add Item"}
                    </Button>
                  </div>
                </form>
              </Form>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="font-medium">
                  Progress: {completedCount} / {totalCount}
                </span>
              </div>
              <span className="text-sm text-muted-foreground">
                {totalCount > 0
                  ? `${Math.round((completedCount / totalCount) * 100)}% complete`
                  : "No items"}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            {isLoading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-16" />
                ))}
              </div>
            ) : items && items.length > 0 ? (
              <div>
                {items.map((item) => (
                  <ChecklistItemRow
                    key={item.id}
                    item={item}
                    onToggle={(id, completed) => toggleMutation.mutate({ id, completed })}
                    onDelete={(id) => deleteMutation.mutate(id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <CheckCircle2 className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No checklist items yet</p>
                <p className="text-sm text-muted-foreground">
                  Add items manually or scan your lecture folders to get started
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
