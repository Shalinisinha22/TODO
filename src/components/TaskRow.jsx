import { useState } from 'react'

const priorityColors = {
  low: 'badge-low',
  medium: 'badge-medium',
  high: 'badge-high',
}

export function TaskRow({
  task,
  index,
  isFirst,
  isLast,
  onToggle,
  onDelete,
  onUpdate,
  onReorder,
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(task.title)

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', String(index))
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const fromIndex = Number(e.dataTransfer.getData('text/plain'))
    const toIndex = index
    if (!Number.isNaN(fromIndex)) {
      onReorder(fromIndex, toIndex)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleSaveTitle = () => {
    if (draftTitle.trim() && draftTitle !== task.title) {
      onUpdate(task.id, { title: draftTitle.trim() })
    }
    setIsEditing(false)
  }

  return (
    <li
      className={`task-row ${task.completed ? 'completed' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-main">
        <button
          className="checkbox"
          type="button"
          role="checkbox"
          aria-checked={task.completed}
          aria-label={task.completed ? 'Mark as active' : 'Mark as completed'}
          onClick={() => onToggle(task.id)}
        >
          {task.completed && '✓'}
        </button>
        <div className="task-text">
          {isEditing ? (
            <input
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={handleSaveTitle}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveTitle()
                if (e.key === 'Escape') {
                  setDraftTitle(task.title)
                  setIsEditing(false)
                }
              }}
              autoFocus
            />
          ) : (
            <div
              className="task-title"
              onDoubleClick={() => setIsEditing(true)}
            >
              {task.title}
            </div>
          )}
          {task.description && (
            <div className="task-description">{task.description}</div>
          )}
          <div className="task-meta">
            <span className="badge category-badge">{task.category}</span>
            <span className={`badge ${priorityColors[task.priority]}`}>
              {task.priority}
            </span>
          </div>
        </div>
      </div>
      <div className="task-actions">
        <button
          type="button"
          className="ghost icon-button"
          onClick={() => onReorder(index, index - 1)}
          disabled={isFirst}
          aria-label="Move task up"
        >
          ↑
        </button>
        <button
          type="button"
          className="ghost icon-button"
          onClick={() => onReorder(index, index + 1)}
          disabled={isLast}
          aria-label="Move task down"
        >
          ↓
        </button>
        <button
          className="ghost icon-button"
          onClick={() => setIsEditing((v) => !v)}
          aria-label="Edit task title"
        >
          ✏️
        </button>
        <button
          className="ghost danger icon-button"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          🗑
        </button>
      </div>
    </li>
  )
}


