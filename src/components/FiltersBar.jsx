import { useDispatch, useSelector } from 'react-redux'
import {
  selectPresent,
  setCategoryFilter,
  setFilterStatus,
  setPriorityFilter,
  setSearchQuery,
} from '../features/tasks/tasksSlice'

export function FiltersBar() {
  const dispatch = useDispatch()
  const { filterStatus, searchQuery, categoryFilter, priorityFilter, items } =
    useSelector(selectPresent)

  const categories = Array.from(new Set(items.map((t) => t.category))).filter(
    Boolean,
  )

  return (
    <div className="card filters-bar">
      <div className="field-row">
        <div className="field grow">
          <label htmlFor="search">Search</label>
          <input
            id="search"
            type="search"
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
            placeholder="Search by title or description"
          />
        </div>
      </div>
      <div className="field-row wrap">
        <div className="chip-group" role="radiogroup" aria-label="Filter by status">
          {['all', 'active', 'completed'].map((status) => (
            <button
              key={status}
              type="button"
              className={`chip ${filterStatus === status ? 'chip-active' : ''}`}
              onClick={() => dispatch(setFilterStatus(status))}
            >
              {status[0].toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>
        <div className="field">
          <label htmlFor="categoryFilter">Category</label>
          <select
            id="categoryFilter"
            value={categoryFilter}
            onChange={(e) => dispatch(setCategoryFilter(e.target.value))}
          >
            <option value="all">All</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="priorityFilter">Priority</label>
          <select
            id="priorityFilter"
            value={priorityFilter}
            onChange={(e) => dispatch(setPriorityFilter(e.target.value))}
          >
            <option value="all">All</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
    </div>
  )
}



