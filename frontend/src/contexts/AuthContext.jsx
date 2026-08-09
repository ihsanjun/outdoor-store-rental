import { createContext, useContext, useState, useCallback, useEffect } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'))
    } catch {
      return null
    }
  })

  const [token, setToken] = useState(() => localStorage.getItem('token'))

  const isAuthenticated = !!token && !!user
  const isAdmin = isAuthenticated && user?.role === 'admin'

  const saveAuth = useCallback((token, user) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setToken(token)
    setUser(user)
  }, [])

  const clearAuth = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }, [])

  const login = useCallback(async (email, password) => {
    const res = await api.post('/login', { email, password })
    const { token, user } = res.data.data
    saveAuth(token, user)
    return user
  }, [saveAuth])

  const register = useCallback(async (name, email, password, password_confirmation) => {
    const res = await api.post('/register', { name, email, password, password_confirmation })
    const { token, user } = res.data.data
    saveAuth(token, user)
    return user
  }, [saveAuth])

  const logout = useCallback(async () => {
    try {
      await api.post('/logout')
    } catch {
      // tetap logout walau request gagal
    }
    clearAuth()
  }, [clearAuth])

  const fetchUser = useCallback(async () => {
    if (!token) return
    try {
      const res = await api.get('/user')
      const userData = res.data.data
      localStorage.setItem('user', JSON.stringify(userData))
      setUser(userData)
    } catch {
      clearAuth()
    }
  }, [token, clearAuth])

  useEffect(() => {
    if (token) fetchUser()
  }, [])

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, isAdmin, login, register, logout, fetchUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
