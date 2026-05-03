import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import LogPanel from '../components/LogPanel'

const screenVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

export default function TerminalScreen({ logs, connected, clearLogs, getSystemStats }) {
  const [showStats, setShowStats] = useState(false)
  const [stats, setStats] = useState(null)

  const handleStats = useCallback(async () => {
    const data = await getSystemStats()
    if (data) { setStats(data); setShowStats(true) }
  }, [getSystemStats])

  return (
    <motion.div variants={screenVariants} initial="initial" animate="animate" exit="exit"
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{ display:'flex', flexDirection:'column', flex:1, overflow:'hidden' }}>

      {/* Header */}
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'16px', borderBottom:'1px solid var(--border-color)' }}>
        <h2 style={{ fontSize:'18px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>⌘ Live Terminal</h2>
        <div style={{ display:'flex', gap:'8px' }}>
          <button onClick={handleStats} style={{ fontSize:'12px', padding:'6px 14px', borderRadius:'8px', border:'1px solid var(--border-color)', background:'transparent', color:'var(--text-muted)', cursor:'pointer' }}>Stats</button>
          <button onClick={clearLogs} style={{ fontSize:'12px', padding:'6px 14px', borderRadius:'8px', border:'1px solid var(--border-color)', background:'transparent', color:'var(--text-muted)', cursor:'pointer' }}>Clear</button>
        </div>
      </div>

      {/* Connection banner */}
      <div style={{ padding:'8px 16px' }}>
        <div style={{ display:'inline-flex', alignItems:'center', gap:'8px', padding:'6px 14px', borderRadius:'9999px',
          background: connected ? 'rgba(0,214,143,0.1)' : 'rgba(255,71,87,0.1)',
          border: `1px solid ${connected ? 'rgba(0,214,143,0.3)' : 'rgba(255,71,87,0.3)'}` }}>
          <span style={{ width:'6px', height:'6px', borderRadius:'50%', background: connected ? 'var(--success)' : 'var(--error)' }} />
          <span style={{ fontSize:'11px', fontWeight:600, color: connected ? 'var(--success)' : 'var(--error)' }}>
            {connected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </div>

      {/* Log Panel */}
      <div style={{ flex:1, padding:'0 16px 16px', display:'flex', overflow:'hidden' }}>
        <LogPanel logs={logs} />
      </div>

      {/* Stats Modal */}
      <AnimatePresence>
        {showStats && (
          <>
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              onClick={() => setShowStats(false)}
              style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.5)', zIndex:200 }} />
            <motion.div initial={{ y:'100%' }} animate={{ y:0 }} exit={{ y:'100%' }}
              transition={{ type:'spring', damping:30, stiffness:300 }}
              style={{ position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)', width:'100%', maxWidth:'480px',
                background:'var(--bg-secondary)', borderTop:'1px solid var(--border-color)', borderRadius:'20px 20px 0 0', padding:'24px', zIndex:201 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' }}>
                <h3 style={{ fontSize:'16px', fontWeight:700, color:'var(--text-primary)', margin:0 }}>📊 System Stats</h3>
                <button onClick={() => setShowStats(false)} style={{ width:'32px', height:'32px', borderRadius:'50%', background:'var(--bg-card)', border:'1px solid var(--border-color)', color:'var(--text-muted)', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'14px' }}>✕</button>
              </div>
              {stats && (
                <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
                  <div style={{ padding:'16px', borderRadius:'14px', background:'var(--bg-card)', border:'1px solid var(--border-color)' }}>
                    <div style={{ fontSize:'12px', color:'var(--text-muted)', marginBottom:'8px' }}>CPU Load (1m)</div>
                    <div style={{ fontSize:'24px', fontWeight:700, color:'var(--text-primary)' }}>{stats.cpu_load_1m ?? 'N/A'}</div>
                  </div>
                  <div style={{ padding:'16px', borderRadius:'14px', background:'var(--bg-card)', border:'1px solid var(--border-color)' }}>
                    <div style={{ fontSize:'12px', color:'var(--text-muted)', marginBottom:'8px' }}>RAM Usage</div>
                    <div style={{ fontSize:'24px', fontWeight:700, color:'var(--text-primary)' }}>
                      {stats.ram_used_gb ?? '?'} GB <span style={{ fontSize:'14px', fontWeight:400, color:'var(--text-muted)' }}>/ {stats.ram_total_gb ?? '?'} GB</span>
                    </div>
                    {stats.ram_used_gb && stats.ram_total_gb && (
                      <div style={{ marginTop:'10px', height:'6px', borderRadius:'3px', background:'var(--bg-primary)' }}>
                        <div style={{ height:'100%', borderRadius:'3px', width:`${Math.min((stats.ram_used_gb/stats.ram_total_gb)*100,100)}%`, background:'linear-gradient(90deg, var(--accent), #a29bfe)', transition:'width 0.5s ease' }} />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
