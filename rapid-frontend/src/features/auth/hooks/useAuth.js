import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthContext } from '../../../context/AuthContext'
import { validateSignInForm } from '../services/authValidation'

export function useAuth() {
  const {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    clearError,
  } = useAuthContext()
  const navigate = useNavigate()

  const signIn = useCallback(async (email, password) => {
    const validation = validateSignInForm({ email, password })
    if (!validation.valid) {
      throw new Error(validation.message)
    }

    const result = await login(email, password)
    navigate('/', { replace: true })
    return result
  }, [login, navigate])

  const signOut = useCallback(async () => {
    await logout()
    navigate('/')
  }, [logout, navigate])

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    signIn,
    signOut,
    clearError,
  }
}
