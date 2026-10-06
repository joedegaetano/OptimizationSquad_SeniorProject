import './App.css'
import { useEffect, useState } from 'react'

function App() {
  const [health, setHealth] = useState('Checking backend and database...')

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('http://localhost:4000/api/health')
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }
        const data = await response.json()
        setHealth(`Backend: ${data.status} | Database: ${data.database}`)
      } catch {
        setHealth('Backend unavailable. Start the Node.js API and PostgreSQL.')
      }
    }

    checkHealth()
  }, [])

  return (
    <main className="app-shell">
      <h1>Optimization Squad Platform</h1>
      <p>React frontend + Node.js backend + PostgreSQL database</p>
      <div className="status-card">{health}</div>
    </main>
  )
}

export default App
