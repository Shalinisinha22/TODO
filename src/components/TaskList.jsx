import { useDispatch } from 'react-redux'
import {
  deleteTask,
  reorderTasks,
  toggleCompletion,
  updateTask,
} from '../features/tasks/tasksSlice'
import { TaskRow } from './TaskRow.jsx'

export function TaskList({ tasks }) {
  const dispatch = useDispatch()

  const handleToggle = (id) => dispatch(toggleCompletion(id))
  const handleDelete = (id) => dispatch(deleteTask(id))
  const handleUpdate = (id, changes) =>
    dispatch(updateTask({ id, changes }))

  const handleReorder = (sourceIndex, destinationIndex) => {
    dispatch(reorderTasks({ sourceIndex, destinationIndex }))
  }

  if (!tasks.length) {
    return (
      <div className="card empty-state" role="status">
        <p>No tasks yet. Add your first task to get started.</p>
      </div>
    )
  }

  return (
    <ul className="card task-list" aria-label="Tasks list">
      {tasks.map((task, index) => (
        <TaskRow
          key={task.id}
          task={task}
          index={index}
          isFirst={index === 0}
          isLast={index === tasks.length - 1}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
          onReorder={handleReorder}
        />
      ))}
    </ul>
  )
}


