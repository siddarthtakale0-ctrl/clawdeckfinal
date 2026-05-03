import { motion } from 'framer-motion'

export default function TaskCard({ task, onClick, disabled, small = false }) {
  return (
    <motion.button
      id={`task-${task.id}`}
      onClick={() => onClick(task.id)}
      disabled={disabled}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: small ? '6px' : '10px',
        padding: small ? '14px 8px' : '20px 12px',
        borderRadius: small ? '12px' : '16px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1,
        pointerEvents: disabled ? 'none' : 'auto',
        color: 'var(--text-primary)',
        WebkitTapHighlightColor: 'transparent',
        overflow: 'hidden',
        width: '100%',
      }}
      onHoverStart={(e) => {
        if (!disabled) {
          e.target.closest('button').style.borderColor = task.color
          e.target.closest('button').style.boxShadow = `0 0 20px ${task.color}33, 0 4px 20px rgba(0,0,0,0.3)`
        }
      }}
      onHoverEnd={(e) => {
        e.target.closest('button').style.borderColor = 'var(--border-color)'
        e.target.closest('button').style.boxShadow = 'none'
      }}
    >
      {/* AI badge */}
      {task.type === 'ai' && (
        <span
          style={{
            position: 'absolute',
            top: '6px',
            right: '6px',
            fontSize: '9px',
            fontWeight: 700,
            padding: '2px 6px',
            borderRadius: '9999px',
            background: 'rgba(108, 92, 231, 0.25)',
            color: 'var(--accent)',
            letterSpacing: '0.05em',
          }}
        >
          AI
        </span>
      )}

      <span style={{ fontSize: small ? '22px' : '32px', lineHeight: 1 }}>
        {task.icon}
      </span>
      <span
        style={{
          fontSize: small ? '11px' : '13px',
          fontWeight: 600,
          letterSpacing: '0.02em',
          color: 'var(--text-primary)',
          textAlign: 'center',
        }}
      >
        {task.label}
      </span>

      {/* Bottom accent line */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          height: '2px',
          width: '0%',
          borderRadius: '9999px',
          background: task.color,
          transition: 'width 0.3s ease',
        }}
        className="task-card-accent"
      />

      <style>{`
        #task-${task.id}:hover .task-card-accent {
          width: 70% !important;
        }
      `}</style>
    </motion.button>
  )
}
