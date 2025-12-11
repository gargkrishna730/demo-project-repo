import React, { useEffect, useState } from 'react'
import { getHealth } from './apiClient'

function App() {
  const [health, setHealth] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getHealth()
      .then((data) => {
        setHealth(data)
        setError('')
      })
      .catch((err) => {
        setError(err.message || 'Unable to reach the API')
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>Interview Frontend</h1>
      <p>This tiny app checks the backend health endpoint.</p>

      {loading && <p>Loading health status...</p>}
      {error && !loading && <p style={{ color: 'red' }}>Error: {error}</p>}

      {health && (
        <section style={{ marginTop: '1rem' }}>
          <h2>API Health</h2>
          <ul>
            <li>
              <strong>Status:</strong> {health.status}
            </li>
            <li>
              <strong>Service:</strong> {health.service}
            </li>
            <li>
              <strong>Timestamp:</strong> {health.timestamp}
            </li>
            {health.message ? (
              <li>
                <strong>Message:</strong> {health.message}
              </li>
            ) : null}
          </ul>
        </section>
      )}
    </main>
  )
}

export default App
