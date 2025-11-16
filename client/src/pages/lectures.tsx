import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Plus, FileText, Scan } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLectureSchema, type Lecture, type InsertLecture, type ScanResult } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Lectures() {
  const [selectedLecture, setSelectedLecture] = useState<Lecture | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isScanOpen, setIsScanOpen] = useState(false);
  const { toast } = useToast();

  const { data: lectures, isLoading } = useQuery<Lecture[]>({
    queryKey: ["/api/lectures"],
  });

  const form = useForm<InsertLecture>({
    resolver: zodResolver(insertLectureSchema),
    defaultValues: {
      title: "",
      path: "",
      content: "",
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: InsertLecture) => {
      return await apiRequest("POST", "/api/lectures", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/lectures"] });
      toast({ title: "Lecture added successfully" });
      setIsAddOpen(false);
      form.reset();
    },
    onError: () => {
      toast({ title: "Failed to add lecture", variant: "destructive" });
    },
  });

  const scanMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest<ScanResult>("GET", "/api/scan");
    },
    onSuccess: (data) => {
      toast({ 
        title: "Scan complete", 
        description: `Generated ${data.generatedChecklist.length} checklist items`
      });
      queryClient.invalidateQueries({ queryKey: ["/api/lectures"] });
      queryClient.invalidateQueries({ queryKey: ["/api/checklist"] });
      setIsScanOpen(false);
    },
    onError: () => {
      toast({ title: "Failed to scan lectures", variant: "destructive" });
    },
  });

  const onSubmit = (data: InsertLecture) => {
    createMutation.mutate(data);
  };

  return (
    <div className="flex-1 overflow-hidden flex">
      <div className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-8 space-y-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2" data-testid="text-page-title">
                Lectures
              </h1>
              <p className="text-muted-foreground">
                Manage your study materials and lecture notes
              </p>
            </div>
            <div className="flex gap-2">
              <Dialog open={isScanOpen} onOpenChange={setIsScanOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" data-testid="button-scan-lectures">
                    <Scan className="h-4 w-4 mr-2" />
                    Scan Lectures
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Scan Lecture Folder</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      This will scan the seed lectures folder and automatically generate
                      checklist items from the table of contents.
                    </p>
                    <Button
                      onClick={() => scanMutation.mutate()}
                      disabled={scanMutation.isPending}
                      data-testid="button-confirm-scan"
                      className="w-full"
                    >
                      {scanMutation.isPending ? "Scanning..." : "Start Scan"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="button-add-lecture">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Lecture
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Lecture</DialogTitle>
                  </DialogHeader>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel data-testid="label-lecture-title">Title</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="Introduction to Machine Learning"
                                data-testid="input-lecture-title"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="path"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel data-testid="label-lecture-path">Path</FormLabel>
                            <FormControl>
                              <Input
                                {...field}
                                placeholder="lectures/ml-intro.md"
                                data-testid="input-lecture-path"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="content"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel data-testid="label-lecture-content">Content</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="# Lecture Notes&#10;&#10;## Introduction&#10;Content here..."
                                className="min-h-48 font-serif"
                                data-testid="input-lecture-content"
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
                          data-testid="button-cancel-lecture"
                        >
                          Cancel
                        </Button>
                        <Button
                          type="submit"
                          disabled={createMutation.isPending}
                          data-testid="button-submit-lecture"
                        >
                          {createMutation.isPending ? "Adding..." : "Add Lecture"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32" />
              ))}
            </div>
          ) : lectures && lectures.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {lectures.map((lecture) => (
                <Card
                  key={lecture.id}
                  className="cursor-pointer hover-elevate"
                  onClick={() => setSelectedLecture(lecture)}
                  data-testid={`lecture-card-${lecture.id}`}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 text-primary mt-0.5" />
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-base" data-testid={`text-lecture-title-${lecture.id}`}>
                          {lecture.title}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground mt-1">
                          {lecture.path}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3">
                      {lecture.content.substring(0, 150)}...
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium mb-2">No lectures yet</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Add your first lecture or scan the lectures folder
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {selectedLecture && (
        <div className="w-96 border-l bg-card overflow-hidden flex flex-col">
          <div className="p-4 border-b">
            <h2 className="text-lg font-semibold" data-testid="text-selected-lecture-title">
              {selectedLecture.title}
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              {selectedLecture.path}
            </p>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-4">
              <pre className="text-sm font-serif whitespace-pre-wrap" data-testid="text-lecture-content">
                {selectedLecture.content}
              </pre>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
