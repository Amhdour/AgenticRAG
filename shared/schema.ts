import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Lectures - store uploaded/scanned lecture content
export const lectures = pgTable("lectures", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  path: text("path").notNull(), // file path or folder path
  content: text("content").notNull(), // full text content
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertLectureSchema = createInsertSchema(lectures).omit({
  id: true,
  createdAt: true,
});

export type InsertLecture = z.infer<typeof insertLectureSchema>;
export type Lecture = typeof lectures.$inferSelect;

// Checklist Items - generated from lecture TOC or manually created
export const checklistItems = pgTable("checklist_items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  lectureId: varchar("lecture_id"), // optional reference to source lecture
  title: text("title").notNull(),
  depth: integer("depth").notNull().default(0), // hierarchy level (0, 1, 2 for nesting)
  status: text("status").notNull().default("pending"), // pending | completed
  estimateMinutes: integer("estimate_minutes"), // optional time estimate
  contextSnippet: text("context_snippet"), // brief context from lecture
  sourcePath: text("source_path"), // which lecture/section this came from
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertChecklistItemSchema = createInsertSchema(checklistItems).omit({
  id: true,
  createdAt: true,
});

export type InsertChecklistItem = z.infer<typeof insertChecklistItemSchema>;
export type ChecklistItem = typeof checklistItems.$inferSelect;

// Tasks - independent task management
export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  tags: text("tags").array().default(sql`ARRAY[]::text[]`), // array of tag strings
  estimateMinutes: integer("estimate_minutes"),
  dueDate: timestamp("due_date"),
  status: text("status").notNull().default("todo"), // todo | in_progress | completed | cancelled
  parentTaskId: varchar("parent_task_id"), // for subtasks
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTaskSchema = createInsertSchema(tasks).omit({
  id: true,
  createdAt: true,
});

export type InsertTask = z.infer<typeof insertTaskSchema>;
export type Task = typeof tasks.$inferSelect;

// Goals - daily/weekly goals for tracking
export const goals = pgTable("goals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // count | time | tasks
  target: integer("target").notNull(), // target number (6 items, 90 minutes, etc)
  metric: text("metric").notNull(), // what we're measuring (checklist_items, minutes, tasks)
  period: text("period").notNull().default("daily"), // daily | weekly
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertGoalSchema = createInsertSchema(goals).omit({
  id: true,
  createdAt: true,
});

export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type Goal = typeof goals.$inferSelect;

// Progress Entries - track daily completions
export const progressEntries = pgTable("progress_entries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  date: timestamp("date").notNull(), // which day
  checklistItemsCompleted: integer("checklist_items_completed").notNull().default(0),
  tasksCompleted: integer("tasks_completed").notNull().default(0),
  minutesStudied: integer("minutes_studied").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertProgressEntrySchema = createInsertSchema(progressEntries).omit({
  id: true,
  createdAt: true,
});

export type InsertProgressEntry = z.infer<typeof insertProgressEntrySchema>;
export type ProgressEntry = typeof progressEntries.$inferSelect;

// Helper types for API responses
export interface DailyProgress {
  date: string;
  checklistItemsCompleted: number;
  tasksCompleted: number;
  minutesStudied: number;
  goals: Goal[];
  progress: {
    checklistItems: { current: number; target: number; percentage: number };
    tasks: { current: number; target: number; percentage: number };
    minutes: { current: number; target: number; percentage: number };
  };
}

export interface ScanResult {
  toc: TOCNode[];
  generatedChecklist: Omit<InsertChecklistItem, "createdAt">[];
}

export interface TOCNode {
  title: string;
  depth: number;
  lineNumber?: number;
  children?: TOCNode[];
}

export interface WeeklyStats {
  dates: string[];
  checklistItems: number[];
  tasks: number[];
  minutes: number[];
}
