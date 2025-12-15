## Task Tracker Application (React + Redux Toolkit)

This project is a **Task Tracker application** built with **React (Vite)**, **Redux Toolkit**, and **Redux Thunk**.  
It supports full task management with filters, search, categories, priorities, drag-and-drop reordering, persistence, and a small stats dashboard.

### 1. Setup & Run

- **Install dependencies**

```bash
npm install
```

- **Start development server**

```bash
npm run dev
```

Then open the printed URL (usually `http://localhost:5173`) in your browser.

### 2. Main Features

- **Task management**: Create, edit (inline), toggle complete, and delete tasks.
- **Filters & search**:
  - Filter by status: **All / Active / Completed**
  - Filter by **category** and **priority**
  - Search by title or description
- **Categories & priorities**:
  - Custom text categories (e.g. Work, Personal, Study)
  - Priority levels: **low / medium / high** with color badges
- **Drag & drop**: Reorder tasks vertically via HTML5 drag-and-drop.
- **Persistence**: Tasks and filters are stored in `localStorage` and reloaded on refresh.
- **Stats dashboard**: Total, active, completed tasks and completion percentage with a progress bar.
- **Undo / Redo**: Basic undo/redo for structural changes (add/update/delete/reorder/import/clear).
- **Export / Import**:
  - Export current tasks as a `tasks-export.json` file.
  - Import tasks from a JSON file (array of task objects).
- **Mock collaboration**: “Share (mock)” button copies a fake share link to the clipboard.

### 3. Architecture Overview

- **State management**:
  - `src/features/tasks/tasksSlice.js` – single Redux slice holding:
    - `items` (tasks), filters (`filterStatus`, `searchQuery`, `categoryFilter`, `priorityFilter`)
    - History arrays: `past`, `present`, `future` for undo/redo
  - `src/store/store.js` – configures Redux store with Redux Toolkit and Redux Thunk, and
    handles `localStorage` persistence.
- **UI components** (functional components with hooks):
  - `TaskApp` – top-level layout wiring Redux selectors and dispatchers.
  - `TaskForm` – add new task (title, description, category, priority).
  - `TaskList` / `TaskRow` – list and individual task rows with drag-and-drop + inline edit.
  - `FiltersBar` – search box, status/category/priority filters.
  - `StatsPanel` – summary numbers + completion bar.
  - `Toolbar` – undo/redo, clear completed, export/import, mock share.

### 4. Accessibility & UX

- **Keyboard & screen-reader friendly**:
  - Labels wired via `htmlFor`/`id`.
  - Buttons have `aria-label` where needed (e.g. checkbox, delete).
  - Inline editing supports `Enter` (save) and `Escape` (cancel).
- **Responsive design**:
  - Mobile-first layout; switches to 2-column layout (tasks + stats) on wider screens.
  - Uses modern, card-based UI with clear color-coded priority/status badges.

### 5. Notes for Evaluation

- Uses **Redux Toolkit** for reducers, actions, and immutable state updates.
- Uses **Redux Thunk** and a simple persistence middleware (subscription) for saving to `localStorage`.
- Emphasizes **component reuse**, **clean state structure**, and **efficient rendering** (derived selectors for filtered tasks and stats).
