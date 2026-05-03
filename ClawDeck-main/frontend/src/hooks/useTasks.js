import { useState, useEffect, useCallback } from 'react'

export function useTasks({ addLog, setStatus, setActiveTask, setTab }) {
  const [projectPath, setProjectPath] = useState('')
  const [activeProject, setActiveProject] = useState('')
  const [smartInput, setSmartInput] = useState('')

  // Fetch initial project dir
  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(d => {
        setProjectPath(d.dir)
        setActiveProject(d.dir)
      })
      .catch(err => {
        addLog('stderr', `Error fetching health: ${err.message}`)
      })
  }, [addLog])

  const runTask = useCallback(async (taskId) => {
    setStatus('running')
    setActiveTask(taskId)
    addLog('info', `● Starting task: ${taskId}`)
    setTab('terminal')

    try {
      const res = await fetch('/api/run-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ task: taskId }),
      })

      if (!res.ok) {
        const err = await res.json()
        addLog('stderr', `Error: ${err.error || 'Unknown error'}`)
        setStatus('error')
        setActiveTask(null)
      }
    } catch (err) {
      addLog('stderr', `Network error: ${err.message}`)
      setStatus('error')
      setActiveTask(null)
    }
  }, [addLog, setStatus, setActiveTask, setTab])

  const runSmartTask = useCallback(async () => {
    if (!smartInput.trim()) return
    setStatus('running')
    setActiveTask('smart-task')
    addLog('info', `● Smart Task: "${smartInput}"`)
    setTab('terminal')

    try {
      const res = await fetch('/api/smart-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ input: smartInput }),
      })

      if (!res.ok) {
        const err = await res.json()
        addLog('stderr', `Error: ${err.error || 'Unknown error'}`)
        setStatus('error')
        setActiveTask(null)
      } else {
        setSmartInput('')
      }
    } catch (err) {
      addLog('stderr', `Network error: ${err.message}`)
      setStatus('error')
      setActiveTask(null)
    }
  }, [smartInput, addLog, setStatus, setActiveTask, setTab])

  const handleSetProject = useCallback(async () => {
    try {
      const res = await fetch('/api/set-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: projectPath }),
      })
      const data = await res.json()
      if (res.ok) {
        setActiveProject(data.path)
        addLog('info', `✅ Project changed to: ${data.path}`)
        return { success: true, path: data.path }
      } else {
        addLog('stderr', `❌ Failed to set project: ${data.error}`)
        return { success: false, error: data.error }
      }
    } catch (err) {
      addLog('stderr', `❌ Network error: ${err.message}`)
      return { success: false, error: err.message }
    }
  }, [projectPath, addLog])

  const getSystemStats = useCallback(async () => {
    try {
      const res = await fetch('/api/system-stats')
      const data = await res.json()
      if (res.ok) {
        return data
      }
      return null
    } catch (err) {
      addLog('stderr', `❌ Network error: ${err.message}`)
      return null
    }
  }, [addLog])

  return {
    projectPath,
    setProjectPath,
    activeProject,
    smartInput,
    setSmartInput,
    runTask,
    runSmartTask,
    handleSetProject,
    getSystemStats,
  }
}
