import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import {
  insertLectureSchema,
  insertChecklistItemSchema,
  insertTaskSchema,
  insertGoalSchema,
  type DailyProgress,
  type WeeklyStats,
  type ScanResult,
} from "@shared/schema";
import { extractTOC, tocToChecklist } from "./utils/toc-extractor";
import { readdir, readFile } from "fs/promises";
import { join } from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Lectures
  app.get("/api/lectures", async (req, res) => {
    try {
      const lectures = await storage.getLectures();
      res.json(lectures);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lectures" });
    }
  });

  app.post("/api/lectures", async (req, res) => {
    try {
      const data = insertLectureSchema.parse(req.body);
      const lecture = await storage.createLecture(data);
      res.json(lecture);
    } catch (error) {
      res.status(400).json({ error: "Invalid lecture data" });
    }
  });

  app.delete("/api/lectures/:id", async (req, res) => {
    try {
      await storage.deleteLecture(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete lecture" });
    }
  });

  // Scan lecture folder
  app.get("/api/scan", async (req, res) => {
    try {
      const lecturesPath = join(process.cwd(), "lectures");
      const files = await readdir(lecturesPath);
      const mdFiles = files.filter((f) => f.endsWith(".md") || f.endsWith(".txt"));

      let allChecklist: Omit<typeof insertChecklistItemSchema._type, "createdAt">[] = [];
      let allTOC: ScanResult["toc"] = [];

      // Get existing lectures and checklist items to avoid duplicates
      const existingLectures = await storage.getLectures();
      const existingPaths = new Set(existingLectures.map((l) => l.path));
      const existingChecklist = await storage.getChecklistItems();
      const existingChecklistPaths = new Set(existingChecklist.map((c) => c.sourcePath));

      for (const file of mdFiles) {
        const filePath = `lectures/${file}`;
        
        // Skip if already imported
        if (existingPaths.has(filePath) && existingChecklistPaths.has(filePath)) {
          continue;
        }

        const content = await readFile(join(lecturesPath, file), "utf-8");
        const title = file.replace(/\.(md|txt)$/, "").replace(/-/g, " ");

        // Create lecture only if it doesn't exist
        let lecture;
        if (!existingPaths.has(filePath)) {
          lecture = await storage.createLecture({
            title,
            path: filePath,
            content,
          });
        } else {
          lecture = existingLectures.find((l) => l.path === filePath)!;
        }

        // Extract TOC
        const toc = extractTOC(content, lecture.path);
        allTOC.push(...toc);

        // Generate and save checklist only if items from this source don't exist
        if (!existingChecklistPaths.has(filePath)) {
          const checklist = tocToChecklist(toc, lecture.path, lecture.id);
          allChecklist.push(...checklist);

          // Save checklist items
          for (const item of checklist) {
            await storage.createChecklistItem(item);
          }
        }
      }

      const result: ScanResult = {
        toc: allTOC,
        generatedChecklist: allChecklist,
      };

      res.json(result);
    } catch (error) {
      console.error("Scan error:", error);
      res.status(500).json({ error: "Failed to scan lectures folder" });
    }
  });

  // Checklist Items
  app.get("/api/checklist", async (req, res) => {
    try {
      const items = await storage.getChecklistItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch checklist items" });
    }
  });

  app.post("/api/checklist", async (req, res) => {
    try {
      const data = insertChecklistItemSchema.parse(req.body);
      const item = await storage.createChecklistItem(data);
      res.json(item);
    } catch (error) {
      res.status(400).json({ error: "Invalid checklist item data" });
    }
  });

  app.post("/api/checklist/:id/complete", async (req, res) => {
    try {
      const { completed } = req.body;
      const updates = {
        status: completed ? "completed" : "pending",
        completedAt: completed ? new Date() : null,
      };

      const item = await storage.updateChecklistItem(req.params.id, updates);
      
      if (item && completed) {
        // Update today's progress
        await updateTodayProgress("checklist", 1);
      }

      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to update checklist item" });
    }
  });

  app.delete("/api/checklist/:id", async (req, res) => {
    try {
      await storage.deleteChecklistItem(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete checklist item" });
    }
  });

  // Tasks
  app.get("/api/tasks", async (req, res) => {
    try {
      const tasks = await storage.getTasks();
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const data = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(data);
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const data = insertTaskSchema.partial().parse(req.body);
      const task = await storage.updateTask(req.params.id, data);
      res.json(task);
    } catch (error) {
      res.status(400).json({ error: "Invalid task data" });
    }
  });

  app.patch("/api/tasks/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      const updates: any = { status };
      
      if (status === "completed") {
        updates.completedAt = new Date();
        // Update today's progress
        await updateTodayProgress("tasks", 1);
      }

      const task = await storage.updateTask(req.params.id, updates);
      res.json(task);
    } catch (error) {
      res.status(500).json({ error: "Failed to update task status" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      await storage.deleteTask(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  // Goals
  app.get("/api/goals", async (req, res) => {
    try {
      const goals = await storage.getGoals();
      res.json(goals);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch goals" });
    }
  });

  app.post("/api/goals", async (req, res) => {
    try {
      const data = insertGoalSchema.parse(req.body);
      const goal = await storage.createGoal(data);
      res.json(goal);
    } catch (error) {
      res.status(400).json({ error: "Invalid goal data" });
    }
  });

  app.delete("/api/goals/:id", async (req, res) => {
    try {
      await storage.deleteGoal(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete goal" });
    }
  });

  // Progress
  app.get("/api/progress/today", async (req, res) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      let progress = await storage.getProgressByDate(today);
      if (!progress) {
        progress = await storage.createProgressEntry({
          date: today,
          checklistItemsCompleted: 0,
          tasksCompleted: 0,
          minutesStudied: 0,
        });
      }

      const goals = await storage.getGoals();
      const dailyGoals = goals.filter((g) => g.period === "daily");

      const response: DailyProgress = {
        date: today.toISOString(),
        checklistItemsCompleted: progress.checklistItemsCompleted,
        tasksCompleted: progress.tasksCompleted,
        minutesStudied: progress.minutesStudied,
        goals: dailyGoals,
        progress: {
          checklistItems: calculateProgress(
            progress.checklistItemsCompleted,
            dailyGoals.find((g) => g.metric === "checklist_items")?.target || 0
          ),
          tasks: calculateProgress(
            progress.tasksCompleted,
            dailyGoals.find((g) => g.metric === "tasks")?.target || 0
          ),
          minutes: calculateProgress(
            progress.minutesStudied,
            dailyGoals.find((g) => g.metric === "minutes")?.target || 0
          ),
        },
      };

      res.json(response);
    } catch (error) {
      console.error("Progress error:", error);
      res.status(500).json({ error: "Failed to fetch progress" });
    }
  });

  app.get("/api/progress/weekly", async (req, res) => {
    try {
      const entries = await storage.getProgressEntries();
      const sortedEntries = entries.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      const last7 = sortedEntries.slice(0, 7).reverse();

      // Fill in missing days with zeros
      const dates: string[] = [];
      const checklistItems: number[] = [];
      const tasks: number[] = [];
      const minutes: number[] = [];

      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        date.setHours(0, 0, 0, 0);
        const dateStr = date.toISOString().split("T")[0];

        const entry = last7.find((e) => {
          const entryDateStr = new Date(e.date).toISOString().split("T")[0];
          return entryDateStr === dateStr;
        });

        dates.push(date.toISOString());
        checklistItems.push(entry?.checklistItemsCompleted || 0);
        tasks.push(entry?.tasksCompleted || 0);
        minutes.push(entry?.minutesStudied || 0);
      }

      const stats: WeeklyStats = {
        dates,
        checklistItems,
        tasks,
        minutes,
      };

      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch weekly stats" });
    }
  });

  // Helper function to update today's progress
  async function updateTodayProgress(type: "checklist" | "tasks", increment: number = 1) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let progress = await storage.getProgressByDate(today);
    if (!progress) {
      progress = await storage.createProgressEntry({
        date: today,
        checklistItemsCompleted: 0,
        tasksCompleted: 0,
        minutesStudied: 0,
      });
    }

    const updates: any = {};
    if (type === "checklist") {
      updates.checklistItemsCompleted = progress.checklistItemsCompleted + increment;
    } else if (type === "tasks") {
      updates.tasksCompleted = progress.tasksCompleted + increment;
    }

    await storage.updateProgressEntry(progress.id, updates);
  }

  function calculateProgress(current: number, target: number) {
    return {
      current,
      target,
      percentage: target > 0 ? Math.round((current / target) * 100) : 0,
    };
  }

  const httpServer = createServer(app);
  return httpServer;
}
