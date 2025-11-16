# Design Guidelines: Agentic RAG Study Hub

## Design Approach: Productivity System Architecture

**Selected Approach:** Design System - inspired by Linear's clean efficiency and Notion's content organization
**Rationale:** Information-dense productivity tool requiring consistent patterns, clear hierarchy, and minimal cognitive load for daily studying sessions

## Core Design Principles

1. **Clarity Over Decoration** - Every element serves the learning workflow
2. **Scannable Information** - Quick visual parsing of progress, tasks, and content
3. **Focused Study Mode** - Minimize distractions, maximize content comprehension
4. **Hierarchical Organization** - Clear visual distinction between levels (lectures → checklists → tasks)

---

## Typography System

**Font Family:**
- Primary: Inter (via Google Fonts CDN) - all UI elements, navigation, labels
- Content/Lecture Text: Georgia or serif fallback - for lecture content readability

**Type Scale:**
- Hero/Page Titles: text-3xl font-bold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles/List Items: text-base font-medium (16px)
- Body/Content: text-sm (14px)
- Labels/Metadata: text-xs font-medium uppercase tracking-wide (12px)
- Captions: text-xs (12px)

**Hierarchy Rules:**
- Navigation items: text-sm font-medium
- Checklist items: text-base with text-sm metadata beneath
- Progress percentages: text-2xl font-bold
- Task titles: text-lg font-medium

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 consistently
- Micro spacing (icons, badges): p-2, gap-2
- Component internal: p-4, gap-4
- Section separation: p-6, gap-6
- Major layout blocks: p-8, gap-8

**Three-Column App Layout:**
```
[Left Sidebar: 240px fixed] [Main Content: flex-1] [Right Sidebar: 280px fixed]
```

**Left Navigation (w-60):**
- Full-height sidebar, p-4
- Navigation groups with pb-6 between sections
- Nav items: py-2 px-3 rounded-md
- Icons: w-5 h-5, mr-3

**Main Content Area (flex-1):**
- Max-width constraint: max-w-5xl mx-auto
- Top padding: pt-8
- Horizontal padding: px-8
- Section spacing: space-y-8

**Right Sidebar (w-70):**
- Fixed position on scroll
- Sticky top-0
- p-6
- Card spacing: space-y-4

**Responsive Breakpoints:**
- Mobile (<768px): Stack all columns, hide right sidebar, collapse left nav to icon-only or hamburger
- Tablet (768-1024px): Show left nav + main, hide right sidebar
- Desktop (>1024px): Full three-column layout

---

## Component Library

### Navigation Components

**Left Sidebar Navigation:**
- Section headers: text-xs font-semibold uppercase tracking-wider, pb-2
- Nav items: flex items-center, py-2 px-3, rounded-lg, transition-all
- Active state: font-semibold with subtle visual indicator
- Icons from Heroicons (outline style)

**Top Action Bar (if needed):**
- h-16, flex items-center justify-between
- Search bar: max-w-md flex-1
- Action buttons: ml-4

### Cards & Containers

**Primary Card:**
- rounded-lg border, p-6
- Headers: pb-4 border-b, mb-4
- Shadow: shadow-sm on cards, shadow-md on elevated modals

**Lecture Content Card:**
- Two-column layout on desktop (folder tree | content preview)
- Folder tree: max-w-xs, overflow-auto
- Content area: flex-1, prose formatting for markdown

**Progress Card:**
- Compact header with icon + title
- Large percentage display: text-3xl font-bold
- Progress bar: h-2 rounded-full, overflow-hidden
- Metadata row: text-xs, flex justify-between

### Lists & Checklists

**Checklist Item:**
- flex items-start, py-3, border-b last:border-0
- Checkbox: w-5 h-5, mr-3, mt-0.5
- Title: flex-1, text-base
- Metadata row: text-xs, flex gap-4, mt-1 (source, time estimate)
- Nested items: pl-8 for hierarchy

**Task List Item:**
- Similar to checklist but with status badge
- Tags: inline-flex gap-2, text-xs rounded-full px-2 py-1

**Folder Tree:**
- Indented structure: pl-4 per level
- Expand/collapse icons: w-4 h-4
- File/folder icons: mr-2

### Forms & Inputs

**Input Fields:**
- h-10 for single-line inputs
- px-3 py-2, rounded-md, border
- Focus: ring-2, outline-none
- Labels: text-sm font-medium, mb-2

**Textarea:**
- min-h-24, p-3
- Lecture content inputs: min-h-48

**Select Dropdowns:**
- Styled similar to inputs, h-10
- Custom arrow icon if needed

**Buttons:**
- Primary: px-4 py-2, rounded-md, font-medium
- Secondary: px-4 py-2, rounded-md, border
- Icon-only: w-8 h-8, rounded-md, flex items-center justify-center
- Large CTA (Start Study Session): px-6 py-3, text-base font-semibold

### Data Visualization

**Progress Bars:**
- Container: h-2 rounded-full, overflow-hidden
- Fill: h-full rounded-full, transition-all duration-300
- Variants: h-3 for emphasized progress, h-1 for subtle indicators

**Stats Grid:**
- 3-column grid on desktop: grid grid-cols-3 gap-4
- Each stat: text-center, p-4
- Number: text-2xl font-bold
- Label: text-sm, mt-1

**Weekly Trend Chart:**
- Simple bar chart using div heights
- 7 bars for each day: flex gap-1
- Height based on completion: h-12, h-24, h-32 etc.
- Axis labels: text-xs below bars

### Modals & Overlays

**Modal Container:**
- Fixed inset-0 backdrop
- Centered content: max-w-2xl, rounded-lg
- Header: p-6 border-b
- Body: p-6
- Footer: p-6 border-t, flex justify-end gap-2

**Checklist Preview Modal (before saving scan results):**
- Max-h-96 overflow-auto for item list
- Edit controls inline with each item

### Search & Filters

**Search Bar:**
- w-full on mobile, max-w-md on desktop
- Icon: absolute left-3
- Input: pl-10 pr-4, h-10
- Clear button: absolute right-3

**Filter Buttons:**
- inline-flex gap-2
- Each filter: px-3 py-1.5, text-sm, rounded-full

### Special Components

**QA Interface:**
- Question input: textarea, mb-4
- Submit button: primary style
- Answer display: prose formatting, p-4, rounded-lg, border
- Source citations: text-xs, italic, mt-2

**Practice Prompt Generator:**
- Inline button next to checklist items: text-xs, px-2 py-1
- Generated exercise: p-4, rounded-lg, border-l-4, mt-2

**Goal Progress Widget (Right Sidebar):**
- Header: Today's Goals, text-lg font-semibold, mb-4
- Goal type chip: text-xs px-2 py-1 rounded-full
- Progress circle or bar: mb-2
- Target vs actual: flex justify-between, text-sm

**Pomodoro Timer (if implemented):**
- Circular timer display or simple countdown
- Start/Pause buttons: icon-only, w-12 h-12
- Session type indicator: text-sm

---

## Spacing & Layout Patterns

**Page Layout:**
- Page header: pb-6, border-b, mb-8
- Content sections: space-y-6
- Card grids: grid gap-4 (2-column max for most cards)

**Dashboard Grid:**
- Stats row: grid grid-cols-3 gap-4, mb-8
- Content row: grid grid-cols-2 gap-6 (recent tasks | weekly trend)

**Lecture Scan Results Preview:**
- Two-panel: grid grid-cols-2 gap-6
- Left: folder structure summary
- Right: generated checklist items (scrollable, max-h-96)

---

## Accessibility Standards

- All interactive elements: min-h-10 touch targets
- Form labels: always paired with inputs
- Checkbox states: clear visual indication (checked/unchecked/indeterminate for parent items)
- Focus indicators: consistent ring-2 on all focusable elements
- Screen reader labels: aria-label for icon-only buttons
- Keyboard navigation: logical tab order, arrow keys for lists

---

## Animation Guidelines

**Minimal, Purposeful Motion:**
- Use sparingly, primarily for feedback
- Hover states: subtle scale or shadow changes (transition-transform duration-150)
- Progress updates: smooth transitions (transition-all duration-300)
- NO page-load animations, NO scroll-triggered effects
- Modals: simple fade-in (100-200ms)

**Allowed Animations:**
- Checklist item completion: subtle checkmark animation
- Progress bar fills: smooth width transition
- Dropdown menus: 150ms fade + slide

---

## Icons

**Icon Library:** Heroicons (outline style via CDN)
**Usage:**
- Navigation: outline style, w-5 h-5
- Inline with text: w-4 h-4, mr-2
- Action buttons: w-5 h-5
- Status indicators: w-4 h-4

**Common Icons:**
- FolderIcon, DocumentTextIcon (lectures)
- CheckCircleIcon, ClipboardListIcon (checklists)
- ClockIcon, CalendarIcon (tasks, goals)
- ChartBarIcon (progress)
- MagnifyingGlassIcon (search)
- CogIcon (settings)
- PlusIcon, PencilIcon, TrashIcon (actions)

---

## Images

**No hero images** - This is a productivity application
**Icon/Illustration Usage:**
- Empty states: Simple illustrations (max 200px) with helpful text
- Onboarding: Optional step-by-step graphics
- Settings: No images needed

**Empty State Examples:**
- No lectures: "Upload your first lecture" with document icon
- No tasks: "Create your first task" with checklist icon
- Zero progress: Encouraging message with chart icon

---

## Responsive Considerations

**Mobile (< 768px):**
- Single column layout
- Bottom navigation bar for primary nav
- Right sidebar content moves to bottom of page or collapsible drawer
- Reduce padding: p-4 instead of p-8
- Stack all cards
- Hide less critical metadata

**Tablet (768-1024px):**
- Left nav visible, right sidebar hidden
- 2-column grids reduce to 1-column where appropriate
- Maintain core functionality

**Desktop (>1024px):**
- Full three-column layout
- Optimal spacing and card arrangements
- All features visible simultaneously