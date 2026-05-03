import { useCallback } from 'react'
import { motion } from 'framer-motion'

export default function SmartTaskInput({ value, onChange, onSubmit, disabled }) {
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') onSubmit()
  }, [onSubmit])

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: '16px',
        padding: '6px 6px 6px 16px',
        transition: 'box-shadow 0.2s ease',
      }}
      onFocus={(e) => {
        e.currentTarget.style.boxShadow = '0 0 0 2px rgba(108,92,231,0.4)'
      }}
      onBlur={(e) => {
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder='Ask anything... e.g. run dev, fix build'
        disabled={disabled}
        style={{
          flex: 1,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          fontSize: '14px',
          color: 'var(--text-primary)',
          fontFamily: 'inherit',
        }}
      />
      <motion.button
        onClick={onSubmit}
        disabled={disabled || !value.trim()}
        whileTap={{ scale: 0.92 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          background: disabled ? 'var(--border-color)' : 'var(--accent)',
          border: 'none',
          cursor: disabled || !value.trim() ? 'not-allowed' : 'pointer',
          opacity: disabled || !value.trim() ? 0.5 : 1,
          color: '#fff',
          flexShrink: 0,
        }}
      >
        {disabled ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="40 60" className="animate-spin-slow" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        )}
      </motion.button>
    </div>
  )
}
