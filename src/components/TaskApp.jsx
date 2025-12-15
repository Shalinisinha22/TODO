import { useDispatch, useSelector } from 'react-redux'
import {
  addTask,
  clearCompleted,
  importTasks,
  redo,
  selectFilteredTasks,
   selectCanRedo,
   selectCanUndo,
  selectPresent,
  selectStats,
  undo,
} from '../features/tasks/tasksSlice'
import { TaskForm } from './TaskForm.jsx'
import { TaskList } from './TaskList.jsx'
import { FiltersBar } from './FiltersBar.jsx'
import { StatsPanel } from './StatsPanel.jsx'
import { Toolbar } from './Toolbar.jsx'

export function TaskApp() {
  const dispatch = useDispatch()
  const tasks = useSelector(selectFilteredTasks)
  const present = useSelector(selectPresent)
  const stats = useSelector(selectStats)
  const canUndo = useSelector(selectCanUndo)
  const canRedo = useSelector(selectCanRedo)

  const handleAddTask = (task) => {
    dispatch(addTask(task))
  }

  const handleClearCompleted = () => {
    dispatch(clearCompleted())
  }

  const handleImport = (data) => {
    dispatch(importTasks(data))
  }

  const handleUndo = () => dispatch(undo())
  const handleRedo = () => dispatch(redo())

  return (
    <div className="task-app">
      <header className="app-header">
        <div>
          <h1>Task Tracker</h1>
          <p className="subtitle">Organize your day with priorities, tags and stats.</p>
        </div>
        <Toolbar
          tasks={present.items}
          onClearCompleted={handleClearCompleted}
          onUndo={handleUndo}
          onRedo={handleRedo}
          canUndo={canUndo}
          canRedo={canRedo}
          onImport={handleImport}
        />
      </header>

      <main className="layout">
        <section className="main-column" aria-label="Task editor and list">
          <TaskForm onAddTask={handleAddTask} />
          <FiltersBar />
          <TaskList tasks={tasks} />
        </section>
        <aside className="side-column" aria-label="Task statistics">
          <StatsPanel stats={stats} />
        </aside>
      </main>
    </div>
  )
}


