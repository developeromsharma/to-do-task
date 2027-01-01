import type { Task } from '../types/task'

const STORAGE_KEY = 'crud-tasks'

export function loadTasks(): Task[] {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (!savedTasks) return []

    const parsedTasks: unknown = JSON.parse(savedTasks)
    if (!Array.isArray(parsedTasks)) return []

    return parsedTasks.filter((task): task is Task => {
      if (!task || typeof task !== 'object') return false

      const candidate = task as Record<string, unknown>
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.title === 'string' &&
        typeof candidate.completed === 'boolean' &&
        typeof candidate.createdAt === 'string'
      )
    })
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}
