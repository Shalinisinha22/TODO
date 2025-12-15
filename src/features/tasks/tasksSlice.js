import { createSlice, nanoid } from '@reduxjs/toolkit'

export const initialState = {
  // present holds the current value so we can support undo/redo
  present: {
    items: [],
    filterStatus: 'all', // all | active | completed
    searchQuery: '',
    categoryFilter: 'all',
    priorityFilter: 'all',
  },
  past: [],
  future: [],
}

const priorities = ['low', 'medium', 'high']

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    _commit(state, action) {
      // internal helper to push present into past before mutating
      if (state.present) {
        state.past.push(state.present)
        state.future = []
      }
      state.present = action.payload
    },
    addTask: {
      reducer(state, action) {
        const next = {
          ...state.present,
          items: [...state.present.items, action.payload],
        }
        tasksSlice.caseReducers._commit(state, { payload: next })
      },
      prepare(task) {
        return {
          payload: {
            id: nanoid(),
            title: task.title.trim(),
            description: task.description?.trim() || '',
            completed: false,
            category: task.category || 'General',
            priority: priorities.includes(task.priority)
              ? task.priority
              : 'medium',
            createdAt: new Date().toISOString(),
            order: task.order ?? Date.now(),
          },
        }
      },
    },
    updateTask(state, action) {
      const { id, changes } = action.payload
      const next = {
        ...state.present,
        items: state.present.items.map((t) =>
          t.id === id ? { ...t, ...changes } : t
        ),
      }
      tasksSlice.caseReducers._commit(state, { payload: next })
    },
    deleteTask(state, action) {
      const id = action.payload
      const next = {
        ...state.present,
        items: state.present.items.filter((t) => t.id !== id),
      }
      tasksSlice.caseReducers._commit(state, { payload: next })
    },
    toggleCompletion(state, action) {
      const id = action.payload
      const next = {
        ...state.present,
        items: state.present.items.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        ),
      }
      tasksSlice.caseReducers._commit(state, { payload: next })
    },
    reorderTasks(state, action) {
      const { sourceIndex, destinationIndex } = action.payload
      if (
        sourceIndex === destinationIndex ||
        sourceIndex < 0 ||
        destinationIndex < 0 ||
        sourceIndex >= state.present.items.length ||
        destinationIndex >= state.present.items.length
      ) {
        return
      }
      const items = [...state.present.items]
      const [moved] = items.splice(sourceIndex, 1)
      items.splice(destinationIndex, 0, moved)
      const withOrder = items.map((t, index) => ({
        ...t,
        order: index,
      }))
      const next = {
        ...state.present,
        items: withOrder,
      }
      tasksSlice.caseReducers._commit(state, { payload: next })
    },
    setFilterStatus(state, action) {
      state.present.filterStatus = action.payload
    },
    setSearchQuery(state, action) {
      state.present.searchQuery = action.payload
    },
    setCategoryFilter(state, action) {
      state.present.categoryFilter = action.payload
    },
    setPriorityFilter(state, action) {
      state.present.priorityFilter = action.payload
    },
    clearCompleted(state) {
      const next = {
        ...state.present,
        items: state.present.items.filter((t) => !t.completed),
      }
      tasksSlice.caseReducers._commit(state, { payload: next })
    },
    undo(state) {
      if (!state.past.length) return
      const previous = state.past[state.past.length - 1]
      const newPast = state.past.slice(0, -1)
      state.future.unshift(state.present)
      state.past = newPast
      state.present = previous
    },
    redo(state) {
      if (!state.future.length) return
      const next = state.future[0]
      const newFuture = state.future.slice(1)
      state.past.push(state.present)
      state.future = newFuture
      state.present = next
    },
    importTasks(state, action) {
      const imported = action.payload || []
      const normalized = imported.map((t, index) => ({
        id: t.id || nanoid(),
        title: t.title || 'Untitled Task',
        description: t.description || '',
        completed: !!t.completed,
        category: t.category || 'General',
        priority: priorities.includes(t.priority)
          ? t.priority
          : 'medium',
        createdAt: t.createdAt || new Date().toISOString(),
        order: index,
      }))
      const next = {
        ...state.present,
        items: normalized,
      }
      tasksSlice.caseReducers._commit(state, { payload: next })
    },
    resetAll(state) {
      state.present = initialState.present
      state.past = []
      state.future = []
    },
  },
})

export const {
  addTask,
  updateTask,
  deleteTask,
  toggleCompletion,
  reorderTasks,
  setFilterStatus,
  setSearchQuery,
  setCategoryFilter,
  setPriorityFilter,
  clearCompleted,
  undo,
  redo,
  importTasks,
  resetAll,
} = tasksSlice.actions

export const selectPresent = (state) => state.tasks.present
export const selectCanUndo = (state) => state.tasks.past.length > 0
export const selectCanRedo = (state) => state.tasks.future.length > 0

export const selectFilteredTasks = (state) => {
  const { items, filterStatus, searchQuery, categoryFilter, priorityFilter } =
    selectPresent(state)

  return items
    .filter((t) => {
      if (filterStatus === 'active') return !t.completed
      if (filterStatus === 'completed') return t.completed
      return true
    })
    .filter((t) =>
      searchQuery
        ? t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    )
    .filter((t) =>
      categoryFilter === 'all' ? true : t.category === categoryFilter
    )
    .filter((t) =>
      priorityFilter === 'all' ? true : t.priority === priorityFilter
    )
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

export const selectStats = (state) => {
  const { items } = selectPresent(state)
  const total = items.length
  const completed = items.filter((t) => t.completed).length
  const active = total - completed
  const completionRate = total ? Math.round((completed / total) * 100) : 0
  const byPriority = items.reduce(
    (acc, t) => {
      acc[t.priority] = (acc[t.priority] || 0) + 1
      return acc
    },
    { low: 0, medium: 0, high: 0 },
  )
  return { total, completed, active, completionRate, byPriority }
}

export default tasksSlice.reducer


