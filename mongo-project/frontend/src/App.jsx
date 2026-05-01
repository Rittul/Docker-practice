import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('http://localhost:3000/')

        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }

        const data = await response.json()
        setUsers(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <main className="app">
      <h1>Users</h1>

      {loading && <p>Loading users...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && users.length === 0 && <p>No users found.</p>}

      {!loading && !error && users.length > 0 && (
        <ul className="user-list">
          {users.map((user, index) => (
            <li key={user._id || index} className="user-item">
              <p><strong>Username:</strong> {user.username || user.name || 'N/A'}</p>
              {user.email && <p><strong>Email:</strong> {user.email}</p>}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}

export default App
