import { useState, type FormEvent } from 'react'
import type { TaskInput } from '../../types/task'
import { Button } from '../Button/Button'
import styles from './TaskForm.module.css'

type TaskFormProps = {
  initialTitle?: string
  initialCompleted?: boolean
  submitLabel: string
  onSubmit: (input: TaskInput) => void
  onCancel?: () => void
}

export function TaskForm({
  initialTitle = '',
  initialCompleted = false,
  submitLabel,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const [title, setTitle] = useState(initialTitle)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()

    if (!trimmedTitle) {
      setError('Title is required.')
      return
    }

    if (trimmedTitle.length > 200) {
      setError('Title must be 200 characters or less.')
      return
    }

    setError('')
    onSubmit({ title: trimmedTitle, completed: initialCompleted })
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <input
          className={styles.input}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-label="Task title"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-title-error' : undefined}
          placeholder="What needs to be done?"
          autoFocus={Boolean(onCancel)}
        />
        {error && (
          <p className={styles.error} id="task-title-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className={styles.actions}>
        <Button type="submit">{submitLabel}</Button>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  )
}
