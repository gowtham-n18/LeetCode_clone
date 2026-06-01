import { useState, useEffect } from 'react'
import { User } from '../types'
import { authService } from '../services/auth'

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      authService
        .getCurrentUser()
        .then((user) => {
          setUser(user)
        })
        .catch(() => {
          localStorage.removeItem('token')
          setUser(null)
        })
        .finally(() => {
          setLoading(false)
        })
    } else {
      setLoading(false)
    }
  }, [])

  return { user, loading, setUser }
}
