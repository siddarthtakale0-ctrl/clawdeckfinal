import { useEffect, useRef } from 'react'

export default function LogPanel({ logs }) {
  const endRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [logs])

  const getLineColor = (type) => {
    switch (type) {
      case 'stderr': return 'var(--error)'
      case 'info':   return '#a29bfe'
      default:       return 'var(--terminal-green)'
    }
  }

  return (
    <div
      ref={containerRef}
      style={{
        flex: 1,
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        fontSize: '12px',
        lineHeight: 1.6,
        background: 'var(--terminal-bg)',
        border: '1px solid var(--border-color)',
        borderRadius: '12px',
        padding: '16px',
        overflowY: 'auto',
        scrollBehavior: 'smooth',
        minHeight: '200px',
      }}
    >
      {logs.length === 0 ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '120px',
            color: 'var(--text-muted)',
            fontSize: '13px',
          }}
        >
          Waiting for task execution...
        </div>
      ) : (
        logs.map((log, i) => (
          <div
            key={i}
            style={{
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              color: getLineColor(log.type),
            }}
          >
            {log.text}
          </div>
        ))
      )}
      <div ref={endRef} />
    </div>
  )
}
