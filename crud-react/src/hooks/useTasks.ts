import { useEffect, useState } from 'react'
import { loadTasks, saveTasks } from '../services/taskStorage'
import type { Task, TaskInput } from '../types/task'

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function createTask(input: TaskInput) {
    const task: Task = {
      id: crypto.randomUUID(),
      title: input.title,
      completed: false,
      createdAt: new Date().toISOString(),
    }

    setTasks((currentTasks) => [...currentTasks, task])
  }

  function updateTask(id: string, input: TaskInput) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, title: input.title, completed: input.completed } : task,
      ),
    )
  }

  function deleteTask(id: string) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
  }

  function toggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  function clearCompleted() {
    setTasks((currentTasks) => currentTasks.filter((task) => !task.completed))
  }

  return { tasks, createTask, updateTask, deleteTask, toggleTask, clearCompleted }
}
