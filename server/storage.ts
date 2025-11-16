import { randomUUID } from "crypto";
import type {
  Lecture,
  InsertLecture,
  ChecklistItem,
  InsertChecklistItem,
  Task,
  InsertTask,
  Goal,
  InsertGoal,
  ProgressEntry,
  InsertProgressEntry,
} from "@shared/schema";

export interface IStorage {
  // Lectures
  getLectures(): Promise<Lecture[]>;
  getLecture(id: string): Promise<Lecture | undefined>;
  createLecture(lecture: InsertLecture): Promise<Lecture>;
  deleteLecture(id: string): Promise<void>;

  // Checklist Items
  getChecklistItems(): Promise<ChecklistItem[]>;
  getChecklistItem(id: string): Promise<ChecklistItem | undefined>;
  createChecklistItem(item: InsertChecklistItem): Promise<ChecklistItem>;
  updateChecklistItem(id: string, item: Partial<ChecklistItem>): Promise<ChecklistItem | undefined>;
  deleteChecklistItem(id: string): Promise<void>;

  // Tasks
  getTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<void>;

  // Goals
  getGoals(): Promise<Goal[]>;
  getGoal(id: string): Promise<Goal | undefined>;
  createGoal(goal: InsertGoal): Promise<Goal>;
  deleteGoal(id: string): Promise<void>;

  // Progress Entries
  getProgressEntries(): Promise<ProgressEntry[]>;
  getProgressEntry(id: string): Promise<ProgressEntry | undefined>;
  getProgressByDate(date: Date): Promise<ProgressEntry | undefined>;
  createProgressEntry(entry: InsertProgressEntry): Promise<ProgressEntry>;
  updateProgressEntry(id: string, entry: Partial<ProgressEntry>): Promise<ProgressEntry | undefined>;
}

export class MemStorage implements IStorage {
  private lectures: Map<string, Lecture>;
  private checklistItems: Map<string, ChecklistItem>;
  private tasks: Map<string, Task>;
  private goals: Map<string, Goal>;
  private progressEntries: Map<string, ProgressEntry>;

  constructor() {
    this.lectures = new Map();
    this.checklistItems = new Map();
    this.tasks = new Map();
    this.goals = new Map();
    this.progressEntries = new Map();
  }

  // Lectures
  async getLectures(): Promise<Lecture[]> {
    return Array.from(this.lectures.values());
  }

  async getLecture(id: string): Promise<Lecture | undefined> {
    return this.lectures.get(id);
  }

  async createLecture(insertLecture: InsertLecture): Promise<Lecture> {
    const id = randomUUID();
    const lecture: Lecture = {
      ...insertLecture,
      id,
      createdAt: new Date(),
    };
    this.lectures.set(id, lecture);
    return lecture;
  }

  async deleteLecture(id: string): Promise<void> {
    this.lectures.delete(id);
  }

  // Checklist Items
  async getChecklistItems(): Promise<ChecklistItem[]> {
    return Array.from(this.checklistItems.values());
  }

  async getChecklistItem(id: string): Promise<ChecklistItem | undefined> {
    return this.checklistItems.get(id);
  }

  async createChecklistItem(insertItem: InsertChecklistItem): Promise<ChecklistItem> {
    const id = randomUUID();
    const item: ChecklistItem = {
      ...insertItem,
      id,
      createdAt: new Date(),
    };
    this.checklistItems.set(id, item);
    return item;
  }

  async updateChecklistItem(
    id: string,
    updates: Partial<ChecklistItem>
  ): Promise<ChecklistItem | undefined> {
    const item = this.checklistItems.get(id);
    if (!item) return undefined;

    const updated = { ...item, ...updates };
    this.checklistItems.set(id, updated);
    return updated;
  }

  async deleteChecklistItem(id: string): Promise<void> {
    this.checklistItems.delete(id);
  }

  // Tasks
  async getTasks(): Promise<Task[]> {
    return Array.from(this.tasks.values());
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const id = randomUUID();
    const task: Task = {
      ...insertTask,
      id,
      createdAt: new Date(),
    };
    this.tasks.set(id, task);
    return task;
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;

    const updated = { ...task, ...updates };
    this.tasks.set(id, updated);
    return updated;
  }

  async deleteTask(id: string): Promise<void> {
    this.tasks.delete(id);
  }

  // Goals
  async getGoals(): Promise<Goal[]> {
    return Array.from(this.goals.values());
  }

  async getGoal(id: string): Promise<Goal | undefined> {
    return this.goals.get(id);
  }

  async createGoal(insertGoal: InsertGoal): Promise<Goal> {
    const id = randomUUID();
    const goal: Goal = {
      ...insertGoal,
      id,
      createdAt: new Date(),
    };
    this.goals.set(id, goal);
    return goal;
  }

  async deleteGoal(id: string): Promise<void> {
    this.goals.delete(id);
  }

  // Progress Entries
  async getProgressEntries(): Promise<ProgressEntry[]> {
    return Array.from(this.progressEntries.values());
  }

  async getProgressEntry(id: string): Promise<ProgressEntry | undefined> {
    return this.progressEntries.get(id);
  }

  async getProgressByDate(date: Date): Promise<ProgressEntry | undefined> {
    const dateStr = date.toISOString().split("T")[0];
    return Array.from(this.progressEntries.values()).find((entry) => {
      const entryDateStr = new Date(entry.date).toISOString().split("T")[0];
      return entryDateStr === dateStr;
    });
  }

  async createProgressEntry(insertEntry: InsertProgressEntry): Promise<ProgressEntry> {
    const id = randomUUID();
    const entry: ProgressEntry = {
      ...insertEntry,
      id,
      createdAt: new Date(),
    };
    this.progressEntries.set(id, entry);
    return entry;
  }

  async updateProgressEntry(
    id: string,
    updates: Partial<ProgressEntry>
  ): Promise<ProgressEntry | undefined> {
    const entry = this.progressEntries.get(id);
    if (!entry) return undefined;

    const updated = { ...entry, ...updates };
    this.progressEntries.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
