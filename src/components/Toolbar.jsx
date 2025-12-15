import { useToast } from './ToastProvider.jsx'

export function Toolbar({
  tasks,
  onClearCompleted,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onImport,
}) {
  const { showToast } = useToast()

  const handleExport = () => {
    const dataStr =
      'data:application/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(tasks, null, 2))
    const link = document.createElement('a')
    link.href = dataStr
    link.download = 'tasks-export.json'
    link.click()
  }

  const handleImportFile = (event) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const text = e.target?.result || reader.result
        const parsed = JSON.parse(text)
        // Accept either an array of tasks or a wrapped object { tasks: [...] }
        const tasksArray = Array.isArray(parsed)
          ? parsed
          : Array.isArray(parsed?.tasks)
            ? parsed.tasks
            : null
        if (!tasksArray) {
          showToast('Invalid file format. Expected an array of tasks.', 'error')
          return
        }
        onImport(tasksArray)
        showToast('Tasks imported successfully.', 'success')
      } catch (err) {
        console.error(err)
        showToast('Failed to parse JSON file.', 'error')
      }
    }
    reader.readAsText(file)
    // Allow importing the same file again by clearing the value
    input.value = ''
  }

  const handleShare = () => {
    const mockLink = 'https://example.com/shared-tasks/12345'
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(mockLink)
        .then(() => {
          showToast('Mock share link copied to clipboard.', 'success')
        })
        .catch(() => {
          showToast('Clipboard not available. Copy link from console.', 'error')
          console.log('Mock share link:', mockLink)
        })
    } else {
      showToast('Clipboard not available. Copy link from console.', 'error')
      console.log('Mock share link:', mockLink)
    }
  }

  return (
    <div className="toolbar" aria-label="Task actions">
      <button
        type="button"
        className="ghost"
        onClick={onUndo}
        disabled={!canUndo}
      >
        Undo
      </button>
      <button
        type="button"
        className="ghost"
        onClick={onRedo}
        disabled={!canRedo}
      >
        Redo
      </button>
      <button type="button" className="ghost" onClick={onClearCompleted}>
        Clear completed
      </button>
      <span className="spacer" />
      <button type="button" className="ghost" onClick={handleShare}>
        Share (mock)
      </button>
      <button type="button" className="ghost" onClick={handleExport}>
        Export
      </button>
      <label className="ghost file-input-label">
        Import
        <input
          type="file"
          accept="application/json"
          onChange={handleImportFile}
          style={{ display: 'none' }}
        />
      </label>
    </div>
  )
}



