import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { TASKS } from '../constants/tasks'
import StatusBadge from '../components/StatusBadge'
import RunningIndicator from '../components/RunningIndicator'
import SmartTaskInput from '../components/SmartTaskInput'
import TaskCard from '../components/TaskCard'

const screenVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export default function DashboardScreen({
  status,
  connected,
  activeTask,
  activeProject,
  smartInput,
  setSmartInput,
  runTask,
  runSmartTask,
  onNavigateSettings,
}) {
  const isRunning = status === 'running'

  const shellTasks = useMemo(() => TASKS.filter(t => t.type === 'shell'), [])
  const aiTasks = useMemo(() => TASKS.filter(t => t.type === 'ai'), [])
  const linkTasks = useMemo(() => TASKS.filter(t => t.type === 'link'), [])

  return (
    <motion.div
      variants={screenVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        flex: 1,
        overflowY: 'auto',
        overflowX: 'hidden',
        paddingBottom: '16px',
      }}
    >
      {/* Header */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '16px',
          background: 'rgba(10, 10, 15, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '20px',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #6c5ce7, #a29bfe)',
              color: '#fff',
              flexShrink: 0,
            }}
          >
            C
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', margin: 0, lineHeight: 1.2 }}>
              ClawDeck
            </h1>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0 }}>
              Developer Dashboard
            </p>
          </div>
        </div>
        <StatusBadge status={status} connected={connected} />
      </div>

      {/* Project bar */}
      <button
        onClick={onNavigateSettings}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          margin: '0 16px',
          padding: '10px 14px',
          background: 'var(--bg-secondary)',
          borderRadius: '10px',
          border: '1px solid var(--border-color)',
          cursor: 'pointer',
          textAlign: 'left',
          width: 'calc(100% - 32px)',
          WebkitTapHighlightColor: 'transparent',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '12px',
            color: 'var(--text-secondary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            flex: 1,
          }}
        >
          {activeProject || 'No project set'}
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Running Indicator */}
      <div style={{ padding: '0 16px' }}>
        <RunningIndicator activeTask={activeTask} />
      </div>

      {/* Smart Input */}
      <div style={{ padding: '0 16px' }}>
        <SmartTaskInput
          value={smartInput}
          onChange={setSmartInput}
          onSubmit={runSmartTask}
          disabled={isRunning}
        />
      </div>

      {/* ⚡ Instant Tasks */}
      <section style={{ padding: '0 16px' }}>
        <h2 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.02em' }}>
          ⚡ Instant Tasks
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
          }}
        >
          {shellTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={runTask}
              disabled={isRunning}
            />
          ))}
        </div>
      </section>

      {/* 🧠 AI Tasks */}
      <section style={{ padding: '0 16px' }}>
        <h2 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.02em' }}>
          🧠 AI Tasks
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
          }}
        >
          {aiTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onClick={runTask}
              disabled={isRunning}
              small
            />
          ))}
        </div>
      </section>

      {/* 🌐 Quick Links */}
      <section style={{ padding: '0 16px' }}>
        <h2 style={{ fontSize: '13px', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.02em' }}>
          🌐 Quick Links
        </h2>
        <div
          style={{
            display: 'flex',
            gap: '10px',
            overflowX: 'auto',
            paddingBottom: '4px',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {linkTasks.map(task => (
            <motion.button
              key={task.id}
              whileTap={{ scale: 0.94 }}
              onClick={() => runTask(task.id)}
              disabled={isRunning}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 18px',
                borderRadius: '9999px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 600,
                cursor: isRunning ? 'not-allowed' : 'pointer',
                opacity: isRunning ? 0.4 : 1,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <span>{task.icon}</span>
              {task.label}
            </motion.button>
          ))}
        </div>
      </section>
    </motion.div>
  )
}
