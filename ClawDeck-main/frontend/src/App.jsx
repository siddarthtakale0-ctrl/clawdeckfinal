import { useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useSocket } from './hooks/useSocket'
import { useTasks } from './hooks/useTasks'
import BottomNav from './components/BottomNav'
import DashboardScreen from './screens/DashboardScreen'
import TerminalScreen from './screens/TerminalScreen'
import SettingsScreen from './screens/SettingsScreen'
import './App.css'

function App() {
  const [tab, setTab] = useState('dashboard')

  const {
    connected,
    status,
    setStatus,
    logs,
    activeTask,
    setActiveTask,
    addLog,
    clearLogs,
  } = useSocket()

  const {
    projectPath,
    setProjectPath,
    activeProject,
    smartInput,
    setSmartInput,
    runTask,
    runSmartTask,
    handleSetProject,
    getSystemStats,
  } = useTasks({ addLog, setStatus, setActiveTask, setTab })

  const isRunning = status === 'running'

  const navigateSettings = useCallback(() => {
    setTab('settings')
  }, [])

  return (
    <div
      style={{
        maxWidth: '480px',
        margin: '0 auto',
        height: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', paddingBottom: '80px' }}>
        <AnimatePresence mode="wait">
          {tab === 'dashboard' && (
            <DashboardScreen
              key="dashboard"
              status={status}
              connected={connected}
              activeTask={activeTask}
              activeProject={activeProject}
              smartInput={smartInput}
              setSmartInput={setSmartInput}
              runTask={runTask}
              runSmartTask={runSmartTask}
              onNavigateSettings={navigateSettings}
            />
          )}
          {tab === 'terminal' && (
            <TerminalScreen
              key="terminal"
              logs={logs}
              connected={connected}
              clearLogs={clearLogs}
              getSystemStats={getSystemStats}
            />
          )}
          {tab === 'settings' && (
            <SettingsScreen
              key="settings"
              projectPath={projectPath}
              setProjectPath={setProjectPath}
              handleSetProject={handleSetProject}
              connected={connected}
            />
          )}
        </AnimatePresence>
      </div>

      <BottomNav activeTab={tab} onTabChange={setTab} isRunning={isRunning} />
    </div>
  )
}

export default App
