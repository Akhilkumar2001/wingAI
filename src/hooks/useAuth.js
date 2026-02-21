import { useSelector, useDispatch } from 'react-redux'
import { useCallback } from 'react'
import { loginUser, registerUser, logoutUser, fetchCurrentUser, clearError } from '../store/slices/authSlice'

export function useAuth() {
  const dispatch = useDispatch()
  const auth = useSelector((state) => state.auth)

  const login = useCallback(
    (credentials) => dispatch(loginUser(credentials)),
    [dispatch]
  )

  const register = useCallback(
    (data) => dispatch(registerUser(data)),
    [dispatch]
  )

  const logout = useCallback(
    () => dispatch(logoutUser()),
    [dispatch]
  )

  const checkAuth = useCallback(
    () => dispatch(fetchCurrentUser()),
    [dispatch]
  )

  const resetError = useCallback(
    () => dispatch(clearError()),
    [dispatch]
  )

  return {
    ...auth,
    login,
    register,
    logout,
    checkAuth,
    resetError,
  }
}
