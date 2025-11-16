# Agentic RAG Study Hub

A comprehensive full-stack study management platform for organizing lecture materials, tracking progress, and achieving learning goals.

## Features

### 📚 Lecture Management
- Upload and organize lecture materials (Markdown, plain text)
- Automatic Table of Contents (TOC) extraction from lecture files
- Folder scanning to batch process multiple lectures
- Rich content preview with markdown support

### ✅ Smart Checklists
- Automatic checklist generation from lecture TOC
- Hierarchical organization (nested items)
- Progress tracking with completion timestamps
- Time estimates for each item
- Source context for easy reference

### 📋 Task Management
- Full CRUD operations for tasks
- Status tracking (To Do, In Progress, Completed, Cancelled)
- Tags and categorization
- Due dates and time estimates
- Subtask support

### 🎯 Goal Setting & Progress Tracking
- Daily and weekly goals
- Multiple metric types (checklist items, tasks, study time)
- Real-time progress visualization
- Weekly trend charts
- Completion percentage tracking

### 🎨 Beautiful UI
- Clean, modern interface inspired by Linear and Notion
- Sidebar navigation with intuitive organization
- Responsive design (mobile, tablet, desktop)
- Dark mode support
- Smooth animations and interactions

## Technology Stack

### Frontend
- **React** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn UI** components
- **Wouter** for routing
- **TanStack Query** for data fetching
- **React Hook Form** for forms
- **Recharts** for data visualization

### Backend
- **Express.js** with TypeScript
- **Zod** for validation
- **Drizzle ORM** schemas
- In-memory storage (easily swappable for PostgreSQL)

## Getting Started

### Prerequisites
- Node.js 20.x or higher
- npm or yarn

### Installation

1. **Clone or open in Replit**
   ```bash
   # If running locally
   git clone <your-repo-url>
   cd agentic-rag-study-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the application**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Open http://localhost:5000 in your browser
   - The application will be running with the development server

### Running the Demo

To see the complete workflow in action:

1. **Start the application**
   ```bash
   npm run dev
   ```

2. **In a new terminal, run the demo script**
   ```bash
   tsx demo.ts
   ```

The demo script will:
- Scan the `lectures/` folder (3 sample lecture files included)
- Generate checklist items from lecture TOC
- Create daily goals (6 checklist items, 3 tasks, 90 minutes)
- Create sample tasks
- Complete some checklist items and tasks
- Display progress summary

**Note:** The demo uses in-memory storage. To reset and run again, simply restart the server (stop and run `npm run dev` again).

## Project Structure

```
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Page components (Dashboard, Lectures, etc.)
│   │   ├── lib/            # Utilities and query client
│   │   └── App.tsx         # Main application component
│   └── index.html
├── server/                 # Backend Express application
│   ├── routes.ts           # API route handlers
│   ├── storage.ts          # In-memory storage implementation
│   └── utils/              # Utility functions (TOC extraction)
├── shared/                 # Shared types and schemas
│   └── schema.ts           # Drizzle schemas and Zod validators
├── lectures/               # Sample lecture files
│   ├── introduction-to-rag.md
│   ├── vector-embeddings.md
│   └── retrieval-systems.md
└── README.md
```

## Usage Guide

### Adding Lectures

#### Method 1: Manual Upload
1. Navigate to **Lectures** page
2. Click **Add Lecture** button
3. Fill in title, path, and content
4. Click **Add Lecture**

#### Method 2: Folder Scan
1. Place your `.md` or `.txt` files in the `lectures/` folder
2. Navigate to **Lectures** page
3. Click **Scan Lectures** button
4. Checklists will be automatically generated from the TOC

### Managing Checklists

- View all checklist items on the **Checklists** page
- Check off items as you complete them
- Progress automatically updates on the Dashboard
- Delete items you no longer need
- Add manual checklist items with the **Add Item** button

### Working with Tasks

- Create tasks with descriptions, tags, due dates, and time estimates
- Update task status (To Do → In Progress → Completed)
- Filter tasks by status
- Edit or delete tasks as needed
- Tasks completed count toward your daily goals

### Setting Goals

1. Navigate to **Goals** page
2. Click **Add Goal**
3. Choose what to track (Checklist Items, Tasks, or Study Time)
4. Set your target number
5. Select period (Daily or Weekly)
6. Track progress on the Dashboard

### Monitoring Progress

The **Dashboard** provides:
- Today's progress for each goal type
- Quick stats (items completed, tasks done, time studied)
- Weekly trend charts
- Visual progress bars with percentages

## API Endpoints

### Lectures
- `GET /api/lectures` - List all lectures
- `POST /api/lectures` - Create a new lecture
- `DELETE /api/lectures/:id` - Delete a lecture
- `GET /api/scan` - Scan lectures folder and generate checklists

### Checklist Items
- `GET /api/checklist` - List all checklist items
- `POST /api/checklist` - Create a new checklist item
- `POST /api/checklist/:id/complete` - Toggle completion status
- `DELETE /api/checklist/:id` - Delete a checklist item

### Tasks
- `GET /api/tasks` - List all tasks
- `POST /api/tasks` - Create a new task
- `PATCH /api/tasks/:id` - Update a task
- `PATCH /api/tasks/:id/status` - Update task status
- `DELETE /api/tasks/:id` - Delete a task

### Goals
- `GET /api/goals` - List all goals
- `POST /api/goals` - Create a new goal
- `DELETE /api/goals/:id` - Delete a goal

### Progress
- `GET /api/progress/today` - Get today's progress and goals
- `GET /api/progress/weekly` - Get 7-day progress history

## Data Storage

Currently using **in-memory storage** - data resets when the server restarts.

### Resetting Data

To reset all data and start fresh:
1. Stop the server (Ctrl+C)
2. Restart with `npm run dev`

This will clear all lectures, checklists, tasks, goals, and progress entries.

### Switching to Persistent Storage

To enable persistent storage with PostgreSQL:

1. The project is already configured with Drizzle ORM schemas
2. Follow the Replit PostgreSQL blueprint instructions
3. Update `server/storage.ts` to use database instead of in-memory maps
4. Run database migrations

**Note:** With in-memory storage, the scan endpoint prevents duplicate imports. If you want to re-import after manually editing checklists, restart the server first to clear existing data.

## Customization

### Changing Colors

Edit `client/src/index.css` to customize the color scheme:
- Primary color (buttons, links)
- Background and foreground colors
- Dark mode variants

### Modifying Estimates

The TOC extraction in `server/utils/toc-extractor.ts` includes a simple heuristic for estimating time. Customize the `estimateMinutes()` function to match your learning pace.

### Adding New Metrics

To track additional metrics (e.g., practice problems completed):
1. Update the `progressEntries` schema in `shared/schema.ts`
2. Add the new metric to the storage interface
3. Update the progress calculation in `server/routes.ts`
4. Add UI components to display the new metric

## Privacy & Data

- **No telemetry**: No analytics or tracking
- **Local storage**: All data stays on your machine (or Replit workspace)
- **No external APIs**: Core features work completely offline
- **Open source**: Full transparency of code and data handling

## Future Enhancements

Potential features for next versions:
- **Spaced repetition** with SM-2 algorithm
- **Pomodoro timer** with automatic time tracking
- **Export/import** (JSON, Markdown, ICS)
- **Gamification** (streaks, XP, achievements)
- **Advanced search** with text filtering
- **Calendar integration** for scheduling
- **Collaborative features** for study groups

## License

MIT License - feel free to use and modify for your learning needs!

## Support

For issues or questions:
- Check the documentation above
- Review the demo script for usage examples
- Examine the code comments for implementation details

---

**Happy studying! 📚✨**
