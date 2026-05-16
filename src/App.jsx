import { useState, useEffect } from 'react'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Fetch random users from randomuser.me API
        const response = await fetch('https://randomuser.me/api/?results=6')
        
        if (!response.ok) {
          throw new Error('Failed to fetch users')
        }
        
        const data = await response.json()
        setUsers(data.results)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  const handleRefresh = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch('https://randomuser.me/api/?results=6')
      if (!response.ok) {
        throw new Error('Failed to fetch users')
      }
      const data = await response.json()
      setUsers(data.results)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Random Users</h1>
        <p>Displaying random user data from RandomUser.me API</p>
      </header>

      {error && (
        <div className="error-message">
          Error: {error}
        </div>
      )}

      {loading ? (
        <div className="loading">
          Loading users...
        </div>
      ) : (
        <>
          <button className="refresh-btn" onClick={handleRefresh}>
            Refresh
          </button>

          <div className="users-grid">
            {users.map((user, index) => (
              <div key={index} className="user-card">
                <img 
                  src={user.picture.large} 
                  alt={user.name.first}
                  className="user-avatar"
                />
                <div className="user-info">
                  <h3 className="user-name">
                    {user.name.first} {user.name.last}
                  </h3>
                  <p className="user-email">{user.email}</p>
                  <p className="user-phone">{user.phone}</p>
                  <p className="user-location">
                    {user.location.city}, {user.location.country}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default App
