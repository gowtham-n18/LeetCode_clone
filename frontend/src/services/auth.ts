import apiClient from './api'
import { AuthResponse, User } from '../types'

export const authService = {
  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', { email, password })
    return response.data
  },

  register: async (email: string, username: string, password: string, fullName: string): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/register', {
      email,
      username,
      password,
      fullName,
    })
    return response.data
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get('/auth/me')
    return response.data
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout')
  },

  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/refresh-token', { refreshToken })
    return response.data
  },
}
