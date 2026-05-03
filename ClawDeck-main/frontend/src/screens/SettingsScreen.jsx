import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'

const screenVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
}

function SectionTitle({ children }) {
  return <h3 style={{ fontSize:'13px', fontWeight:700, color:'var(--text-muted)', marginBottom:'12px', letterSpacing:'0.02em' }}>{children}</h3>
}

function Card({ children, style }) {
  return <div style={{ padding:'16px', borderRadius:'14px', background:'var(--bg-card)', border:'1px solid var(--border-color)', ...style }}>{children}</div>
}

export default function SettingsScreen({ projectPath, setProjectPath, handleSetProject, connected }) {
  const [lanUrl, setLanUrl] = useState(null)
  const [qrError, setQrError] = useState(false)
  const [setResult, setSetResult] = useState(null)

  useEffect(() => {
    fetch('/api/ip').then(r => r.json()).then(d => setLanUrl(`http://${d.ip}:5173`)).catch(() => setQrError(true))
  }, [])

  const onSetProject = useCallback(async () => {
    const result = await handleSetProject()
    setSetResult(result)
    setTimeout(() => setSetResult(null), 3000)
  }, [handleSetProject])

  return (
    <motion.div variants={screenVariants} initial="initial" animate="animate" exit="exit"
      transition={{ duration: 0.18, ease: 'easeOut' }}
      style={{ display:'flex', flexDirection:'column', gap:'24px', flex:1, overflowY:'auto', padding:'16px', paddingBottom:'24px' }}>

      <h2 style={{ fontSize:'20px', fontWeight:800, color:'var(--text-primary)', margin:0 }}>⚙️ Settings</h2>

      {/* Project Directory */}
      <section>
        <SectionTitle>Project Directory</SectionTitle>
        <Card>
          <input type="text" value={projectPath} onChange={e => setProjectPath(e.target.value)}
            style={{ width:'100%', padding:'10px 12px', borderRadius:'10px', border:'1px solid var(--border-color)', background:'var(--bg-secondary)',
              color:'var(--text-primary)', fontFamily:"'JetBrains Mono', monospace", fontSize:'12px', outline:'none', marginBottom:'12px', boxSizing:'border-box' }}
            placeholder="/path/to/project" />
          <motion.button whileTap={{ scale:0.96 }} onClick={onSetProject}
            style={{ width:'100%', padding:'12px', borderRadius:'12px', background:'var(--accent)', color:'#fff', border:'none',
              fontSize:'14px', fontWeight:700, cursor:'pointer' }}>
            Set Project
          </motion.button>
          <AnimatePresence>
            {setResult && (
              <motion.p initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                style={{ fontSize:'12px', marginTop:'10px', color: setResult.success ? 'var(--success)' : 'var(--error)' }}>
                {setResult.success ? `✅ Set to: ${setResult.path}` : `❌ ${setResult.error}`}
              </motion.p>
            )}
          </AnimatePresence>
        </Card>
      </section>

      {/* Connection */}
      <section>
        <SectionTitle>Connection</SectionTitle>
        <Card style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>Backend</span>
            <code style={{ fontSize:'12px', color:'var(--text-secondary)', fontFamily:"'JetBrains Mono', monospace" }}>http://localhost:3001</code>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>Frontend</span>
            <code style={{ fontSize:'12px', color:'var(--text-secondary)', fontFamily:"'JetBrains Mono', monospace" }}>http://localhost:5173</code>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
            <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>Socket</span>
            <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
              <span style={{ width:'6px', height:'6px', borderRadius:'50%', background: connected ? 'var(--success)' : 'var(--error)' }} />
              <span style={{ fontSize:'12px', color: connected ? 'var(--success)' : 'var(--error)' }}>
                {connected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
          </div>
        </Card>
      </section>

      {/* QR Code */}
      <section>
        <SectionTitle>📱 Connect Mobile</SectionTitle>
        <Card style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:'16px' }}>
          {qrError ? (
            <p style={{ fontSize:'12px', color:'var(--error)' }}>Could not detect LAN IP</p>
          ) : !lanUrl ? (
            <div style={{ width:'160px', height:'160px', borderRadius:'12px', background:'var(--bg-secondary)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>Loading...</span>
            </div>
          ) : (
            <>
              <div style={{ padding:'12px', borderRadius:'12px', background:'#ffffff' }}>
                <QRCodeSVG value={lanUrl} size={140} bgColor="#ffffff" fgColor="#1a1a2e" level="M" />
              </div>
              <code style={{ fontSize:'12px', padding:'6px 12px', borderRadius:'8px', background:'var(--bg-secondary)', color:'var(--terminal-green)',
                border:'1px solid var(--border-color)', userSelect:'all' }}>
                {lanUrl}
              </code>
            </>
          )}
          <p style={{ fontSize:'10px', color:'var(--text-muted)' }}>Same WiFi network required</p>
        </Card>
      </section>

      {/* About */}
      <section>
        <SectionTitle>About</SectionTitle>
        <Card style={{ display:'flex', flexDirection:'column', gap:'8px' }}>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>Version</span>
            <span style={{ fontSize:'12px', color:'var(--text-secondary)' }}>ClawDeck v0.1</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>Stack</span>
            <span style={{ fontSize:'12px', color:'var(--text-secondary)' }}>React 19 + Vite + Socket.IO</span>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between' }}>
            <span style={{ fontSize:'12px', color:'var(--text-muted)' }}>AI</span>
            <span style={{ fontSize:'12px', color:'var(--text-secondary)' }}>minimax-m2.5-free via OpenCode</span>
          </div>
        </Card>
      </section>
    </motion.div>
  )
}
