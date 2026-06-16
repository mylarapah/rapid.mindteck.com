import { createContext, useContext, useState, useCallback, useMemo } from 'react'
import { authService } from '../features/auth/services/authService'

const AuthContext = createContext(null)

const STORAGE_KEY = 'rapid_auth_user'

function getStoredUser() {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    sessionStorage.removeItem(STORAGE_KEY)
    return null
  }
}

function AuthProvider({ children }) {
  const [user, setUser] = useState(getStoredUser)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const login = useCallback(async (email, password) => {
    setError(null)
    setIsLoading(true)
    try {
      const result = await authService.login({ email, password })
      setUser(result.user)
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result.user))
      return result
    } catch (err) {
      const message = err.message || 'Invalid email or password'
      setError(message)
      const authErr = new Error(message)
      authErr.cause = err
      throw authErr
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // ignore logout errors
    } finally {
      setUser(null)
      setError(null)
      sessionStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const clearError = useCallback(() => setError(null), [])

  const value = useMemo(() => ({
    user,
    isAuthenticated: !!user,
    isLoading,
    error,
    login,
    logout,
    clearError,
  }), [user, isLoading, error, login, logout, clearError])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

function useAuthContext() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}

export { AuthProvider, useAuthContext }
