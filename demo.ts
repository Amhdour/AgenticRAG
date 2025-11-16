/**
 * Demo Script for Agentic RAG Study Hub
 * 
 * This script demonstrates the complete workflow:
 * 1. Scanning lecture files
 * 2. Generating checklists from TOC
 * 3. Creating goals
 * 4. Completing items and tracking progress
 */

const BASE_URL = "http://localhost:5000";

async function apiRequest(method: string, path: string, data?: any) {
  const options: RequestInit = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  
  if (data && method !== "GET") {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`API request failed: ${response.statusText}`);
  }
  
  return response.json();
}

async function runDemo() {
  console.log("🎯 Agentic RAG Study Hub - Demo Script\n");

  try {
    // Step 1: Scan lectures folder
    console.log("📚 Step 1: Scanning lecture files...");
    const scanResult = await apiRequest("GET", "/api/scan");
    console.log(`   ✓ Scanned lectures and generated ${scanResult.generatedChecklist.length} checklist items\n`);

    // Step 2: Create daily goals
    console.log("🎯 Step 2: Creating daily goals...");
    await apiRequest("POST", "/api/goals", {
      type: "count",
      target: 6,
      metric: "checklist_items",
      period: "daily",
    });
    await apiRequest("POST", "/api/goals", {
      type: "count",
      target: 3,
      metric: "tasks",
      period: "daily",
    });
    await apiRequest("POST", "/api/goals", {
      type: "time",
      target: 90,
      metric: "minutes",
      period: "daily",
    });
    console.log("   ✓ Created 3 daily goals\n");

    // Step 3: Create some tasks
    console.log("✅ Step 3: Creating tasks...");
    await apiRequest("POST", "/api/tasks", {
      title: "Build RAG proof of concept",
      description: "Implement a basic RAG system using the concepts from lectures",
      tags: ["project", "rag"],
      estimateMinutes: 120,
      status: "todo",
    });
    await apiRequest("POST", "/api/tasks", {
      title: "Study vector embeddings in depth",
      description: "Review the vector embeddings lecture and take notes",
      tags: ["study"],
      estimateMinutes: 45,
      status: "todo",
    });
    console.log("   ✓ Created 2 tasks\n");

    // Step 4: Complete some checklist items
    console.log("📋 Step 4: Completing checklist items...");
    const checklist = await apiRequest("GET", "/api/checklist");
    const itemsToComplete = checklist.slice(0, 3);
    
    for (const item of itemsToComplete) {
      await apiRequest("POST", `/api/checklist/${item.id}/complete`, { completed: true });
      console.log(`   ✓ Completed: ${item.title}`);
    }
    console.log();

    // Step 5: Complete a task
    console.log("✅ Step 5: Completing a task...");
    const tasks = await apiRequest("GET", "/api/tasks");
    if (tasks.length > 0) {
      await apiRequest("PATCH", `/api/tasks/${tasks[0].id}/status`, { status: "completed" });
      console.log(`   ✓ Completed task: ${tasks[0].title}\n`);
    }

    // Step 6: Check progress
    console.log("📊 Step 6: Checking today's progress...");
    const progress = await apiRequest("GET", "/api/progress/today");
    console.log(`   📈 Checklist items: ${progress.checklistItemsCompleted} completed`);
    console.log(`   📈 Tasks: ${progress.tasksCompleted} completed`);
    console.log(`   📈 Overall progress:`);
    console.log(`      - Checklist: ${progress.progress.checklistItems.percentage}%`);
    console.log(`      - Tasks: ${progress.progress.tasks.percentage}%`);
    console.log();

    console.log("✨ Demo completed successfully!");
    console.log("\n🌐 Open http://localhost:5000 in your browser to see the dashboard\n");

  } catch (error) {
    console.error("❌ Demo failed:", error);
    process.exit(1);
  }
}

// Run with a delay to ensure server is ready
setTimeout(() => {
  runDemo();
}, 2000);
