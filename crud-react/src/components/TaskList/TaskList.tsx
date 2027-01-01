import type { Task, TaskInput } from '../../types/task'
import { Button } from '../Button/Button'
import { TaskForm } from '../TaskForm/TaskForm'
import styles from './TaskList.module.css'

type TaskListProps = {
  tasks: Task[]
  emptyText?: string
  editingId: string | null
  onToggle: (id: string) => void
  onEdit: (id: string) => void
  onCancelEdit: () => void
  onUpdate: (id: string, input: TaskInput) => void
  onDelete: (id: string) => void
}

function formatCreatedAt(createdAt: string) {
  const date = new Date(createdAt)
  if (Number.isNaN(date.getTime())) return 'date unavailable'

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function TaskList({
  tasks,
  emptyText = 'No tasks yet. Add your first one above!',
  editingId,
  onToggle,
  onEdit,
  onCancelEdit,
  onUpdate,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className={styles.empty}>{emptyText}</p>
  }

  return (
    <ul className={styles.list}>
      {tasks.map((task) => (
        <li className={styles.item} key={task.id}>
          {editingId === task.id ? (
            <TaskForm
              initialTitle={task.title}
              initialCompleted={task.completed}
              submitLabel="Save"
              onSubmit={(input) => onUpdate(task.id, input)}
              onCancel={onCancelEdit}
            />
          ) : (
            <>
              <label className={styles.task}>
                <input
                  className={styles.checkbox}
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => onToggle(task.id)}
                  aria-label={`Mark ${task.title} ${task.completed ? 'incomplete' : 'complete'}`}
                />
                <span className={styles.taskText}>
                  <span className={task.completed ? styles.completed : ''}>{task.title}</span>
                  <time className={styles.createdAt} dateTime={task.createdAt}>
                    Created {formatCreatedAt(task.createdAt)}
                  </time>
                </span>
              </label>
              <div className={styles.actions}>
                <Button type="button" variant="secondary" onClick={() => onEdit(task.id)}>
                  Edit
                </Button>
                <Button type="button" variant="danger" onClick={() => onDelete(task.id)}>
                  Delete
                </Button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  )
}
