export default function StatusBadge({ status, connected }) {
  const getConfig = () => {
    if (!connected) return { dot: 'var(--error)', text: 'Offline', glow: false }
    switch (status) {
      case 'running': return { dot: 'var(--warning)', text: 'Running', glow: true }
      case 'success': return { dot: 'var(--success)', text: 'Success', glow: false }
      case 'error':   return { dot: 'var(--error)',   text: 'Error',   glow: false }
      default:        return { dot: 'var(--success)', text: 'Ready',   glow: false }
    }
  }

  const config = getConfig()

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 14px',
        borderRadius: '9999px',
        background: 'rgba(26, 26, 46, 0.6)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(108, 92, 231, 0.15)',
      }}
      className={config.glow ? 'animate-pulse-glow' : ''}
    >
      <span
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          background: config.dot,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: '12px',
          fontWeight: 500,
          letterSpacing: '0.04em',
          color: 'var(--text-secondary)',
        }}
      >
        {config.text}
      </span>
    </div>
  )
}
