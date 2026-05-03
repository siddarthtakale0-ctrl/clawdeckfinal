import { useState, useEffect, useRef, useCallback } from 'react'
import { io } from 'socket.io-client'

export function useSocket() {
  const [connected, setConnected] = useState(false)
  const [status, setStatus] = useState('idle')
  const [logs, setLogs] = useState([])
  const [activeTask, setActiveTask] = useState(null)
  const socketRef = useRef(null)

  const addLog = useCallback((type, text) => {
    setLogs(prev => [...prev, { type, text, ts: Date.now() }])
  }, [])

  const clearLogs = useCallback(() => {
    setLogs([])
  }, [])

  useEffect(() => {
    const socket = io('http://localhost:3001', {
      transports: ['websocket', 'polling'],
    })
    socketRef.current = socket

    socket.on('connect', () => {
      setConnected(true)
      addLog('info', '● Connected to ClawDeck server')
    })

    socket.on('disconnect', () => {
      setConnected(false)
      addLog('info', '● Disconnected from server')
    })

    socket.on('task:log', (data) => {
      addLog(data.type || 'stdout', data.text)
    })

    socket.on('task:status', (data) => {
      setStatus(data.status)
      if (data.status !== 'running') {
        setActiveTask(null)
      }
      if (data.message) {
        addLog('info', `● ${data.message}`)
      }
    })

    return () => {
      socket.disconnect()
    }
  }, [addLog])

  return {
    connected,
    status,
    setStatus,
    logs,
    activeTask,
    setActiveTask,
    addLog,
    clearLogs,
    socketRef,
  }
}
