---
name: crud-react-only
description: Sets up and builds a standalone React + TypeScript + Vite CRUD Task Manager (no backend, tasks saved in localStorage), following the design of the website lesson /learn/react/crud. Use when the user wants to create, scaffold or rebuild the React-only CRUD project, or follow the React CRUD lesson in a real project.
---

# CRUD Task Manager: React only (no backend)

Build a Task Manager that can **Create, Read, Update and Delete** tasks, saved in the browser's
`localStorage`. It is the first project of the CRUD path: later lessons keep this UI and swap
`localStorage` for a real API.

## 1. Ask first

Ask these questions together, in one message, before creating anything. Use the default for any question the user skips.

| Question | Default |
|----------|---------|
| Project folder name? | `crud-react` (in the current directory; stop if it already exists) |
| Build it all now, or teach step by step? | build |

No database, server or Docker is needed.

## 2. Stack

- React 19 + TypeScript + Vite (`react-ts` template), Node.js 22+.
- **No extra npm packages.** Styling with CSS Modules only.

## 3. Specification

**Task**

| Field | Type | Rules |
|-------|------|-------|
| `id` | string | `crypto.randomUUID()` |
| `title` | string | required after trimming, at most 200 characters |
| `completed` | boolean | `false` when created |
| `createdAt` | string | ISO date, set when created |

`TaskInput` = `title` + `completed` (the fields a user can change).

**Features**
- Add a task. An empty title shows "Title is required.", and a title over 200 characters shows "Title must be 200 characters or less.".
- List all tasks with an "X of Y done" counter, and the empty message "No tasks yet. Add your first one above!".
- A checkbox toggles completed (a done task is crossed out).
- Edit a title inline using the same form, with Save and Cancel.
- Delete a task.
- Tasks survive a refresh: they are saved in `localStorage` under the key `crud-tasks`. If the saved data is broken, start with an empty list instead of crashing.

## 4. Structure

```
src/
├── main.tsx, App.tsx          # App renders <TaskApp />
├── index.css                  # page background and font only
├── types/task.ts              # Task, TaskInput
├── services/taskStorage.ts    # loadTasks(), saveTasks(): the ONLY file that touches localStorage
├── hooks/useTasks.ts          # state + createTask, updateTask, deleteTask; saves on every change
└── components/
    ├── Button/                # variants: primary, secondary, danger
    ├── TaskForm/              # one form for create AND edit (initialTitle, submitLabel, onSubmit, onCancel?)
    ├── TaskList/              # rows: checkbox, title, Edit, Delete; inline TaskForm when editing
    └── TaskApp/               # connects useTasks to the UI, holds editingId, shows the counter
```
Every component has its own folder with `Name.tsx` + `Name.module.css`.

## 5. Rules

- Data flows one way: components → `useTasks` → `taskStorage`. Components never touch `localStorage`.
- `TaskForm` validates before calling `onSubmit`, trims the title, and calls `preventDefault()`.
- State updates are immutable (`map`, `filter`, spread). Never push into state.
- Types everywhere (no `any`), semantic HTML, and an `aria-label` on inputs that have no visible label.

## 6. Build steps

1. `node -v` must be 22 or newer.
2. `npm create vite@latest <folder> -- --template react-ts`, then `cd <folder>` and `npm install`.
3. Delete `src/App.css` and `src/assets/`. Replace `index.css` with base styles only.
4. Create the files in this order: types → taskStorage → useTasks → Button → TaskForm → TaskList → TaskApp → App.
5. `npm run build` must finish with no errors, then run `npm run dev`.

## 7. Verify

| # | Do this | Expect |
|---|---------|--------|
| 1 | Add "Buy milk" | Task appears; "0 of 1 done" |
| 2 | Add with an empty input | "Title is required.", nothing added |
| 3 | Tick the checkbox | Crossed out; "1 of 1 done" |
| 4 | Edit → change → Save | New title; Cancel keeps the old one |
| 5 | Refresh (F5) | Tasks still there (DevTools → Application → Local Storage → `crud-tasks`) |
| 6 | Delete | Removed, still gone after refresh |

## 8. Teaching mode

Build one file at a time in the order from step 6. Before each file, explain why it exists. Let the
learner run the app after each component. Give hints before full solutions.
The lesson at `/learn/react/crud` is the reference design.