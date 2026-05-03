import { motion, AnimatePresence } from 'framer-motion'
import { TASKS } from '../constants/tasks'

export default function RunningIndicator({ activeTask }) {
  const taskLabel = TASKS.find(t => t.id === activeTask)?.label || activeTask

  return (
    <AnimatePresence>
      {activeTask && (
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: '12px',
            background: 'rgba(108, 92, 231, 0.08)',
            border: '1px solid rgba(108, 92, 231, 0.3)',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="animate-spin-slow">
            <circle cx="12" cy="12" r="10" stroke="var(--accent)" strokeWidth="3" strokeDasharray="40 60" />
          </svg>
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--accent)' }}>
            Running: {taskLabel}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
