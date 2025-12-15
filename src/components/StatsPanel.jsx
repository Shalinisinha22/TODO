export function StatsPanel({ stats }) {
  const { total, completed, active, completionRate, byPriority } = stats

  return (
    <section className="card stats-panel">
      <h2>Today&apos;s Overview</h2>
      <div className="stats-grid">
        <div className="stat">
          <span className="stat-label">Total</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Active</span>
          <span className="stat-value">{active}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Completed</span>
          <span className="stat-value">{completed}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Completion</span>
          <span className="stat-value">{completionRate}%</span>
        </div>
      </div>
      <div
        className="progress-ring"
        role="img"
        aria-label={`Completion progress: ${completionRate}%`}
      >
        <div
          className="progress-fill"
          style={{ width: `${completionRate}%` }}
        />
      </div>
      <div className="priority-breakdown" aria-label="Tasks by priority">
        <span className="priority-pill low">Low: {byPriority.low}</span>
        <span className="priority-pill medium">
          Medium: {byPriority.medium}
        </span>
        <span className="priority-pill high">High: {byPriority.high}</span>
      </div>
    </section>
  )
}


