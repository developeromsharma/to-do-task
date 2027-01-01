import { useState } from 'react'
import { useTasks } from '../../hooks/useTasks'
import type { TaskInput } from '../../types/task'
import { TaskForm } from '../TaskForm/TaskForm'
import { TaskList } from '../TaskList/TaskList'
import styles from './TaskApp.module.css'

type TaskFilter = 'all' | 'active' | 'done'

export function TaskApp() {
  const { tasks, createTask, updateTask, deleteTask, toggleTask, clearCompleted } = useTasks()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [filter, setFilter] = useState<TaskFilter>('all')
  const doneCount = tasks.filter((task) => task.completed).length
  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed
    if (filter === 'done') return task.completed
    return true
  })

  function handleCreate(input: TaskInput) {
    createTask(input)
  }

  function handleUpdate(id: string, input: TaskInput) {
    updateTask(id, input)
    setEditingId(null)
  }

  function handleDelete(id: string) {
    deleteTask(id)
    if (editingId === id) setEditingId(null)
  }

  function handleClearCompleted() {
    clearCompleted()
    if (editingId && tasks.find((task) => task.id === editingId)?.completed) {
      setEditingId(null)
    }
  }

  const emptyText =
    tasks.length === 0
      ? 'No tasks yet. Add your first one above!'
      : 'No tasks match this filter.'

  return (
    <main className={styles.app}>
      <section className={styles.card} aria-labelledby="task-manager-title">
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>My workspace</p>
            <h1 id="task-manager-title">Task Manager</h1>
          </div>
          <p className={styles.counter}>{doneCount} of {tasks.length} done</p>
        </header>

        <TaskForm submitLabel="Add task" onSubmit={handleCreate} />

        <div className={styles.toolbar} aria-label="Task filters">
          <div className={styles.filters}>
            {(['all', 'active', 'done'] as const).map((option) => (
              <button
                key={option}
                type="button"
                className={`${styles.filterButton} ${filter === option ? styles.activeFilter : ''}`}
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
              >
                {option[0].toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClearCompleted}
            disabled={doneCount === 0}
          >
            Clear completed
          </button>
        </div>

        <TaskList
          tasks={visibleTasks}
          emptyText={emptyText}
          editingId={editingId}
          onToggle={toggleTask}
          onEdit={setEditingId}
          onCancelEdit={() => setEditingId(null)}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </section>
    </main>
  )
}
