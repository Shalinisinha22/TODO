import { configureStore } from '@reduxjs/toolkit'
import tasksReducer, {
  initialState as tasksInitialState,
} from '../features/tasks/tasksSlice'

const STORAGE_KEY = 'task-tracker-state'

function loadState() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY)
    if (!serialized) return undefined
    const parsed = JSON.parse(serialized)
    // If previous format stored only "present", wrap it into full slice shape
    if (!parsed || !parsed.tasks) return undefined
    const savedTasks = parsed.tasks

    // New shape already has present/past/future
    if (savedTasks.present && Array.isArray(savedTasks.present.items)) {
      return { tasks: savedTasks }
    }

    // Old shape: just an array of items or an object with items
    const items = Array.isArray(savedTasks.items)
      ? savedTasks.items
      : Array.isArray(savedTasks)
        ? savedTasks
        : []

    return {
      tasks: {
        ...tasksInitialState,
        present: {
          ...tasksInitialState.present,
          items,
        },
        past: [],
        future: [],
      },
    }
  } catch (e) {
    console.error('Failed to load state from localStorage', e)
    return undefined
  }
}

function saveState(state) {
  try {
    const serialized = JSON.stringify({
      // Persist full slice so undo/redo is preserved
      tasks: state.tasks,
    })
    localStorage.setItem(STORAGE_KEY, serialized)
  } catch (e) {
    console.error('Failed to save state to localStorage', e)
  }
}

const preloaded = loadState()

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
  // Redux Toolkit already includes thunk in the default middleware
  preloadedState: preloaded,
})

store.subscribe(() => {
  saveState(store.getState())
})

export default store


