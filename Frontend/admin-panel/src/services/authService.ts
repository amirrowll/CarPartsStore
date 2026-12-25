import axios from 'axios'

const API_URL = '/api'

const authService = {
  login: async (credentials: { username: string; password: string }) => {
    const response = await axios.post(`${API_URL}/auth/login`, credentials)
    return response.data
  },

  logout: async () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  },

  getAuthHeader: () => {
    const token = localStorage.getItem('token')
    return token ? { Authorization: `Bearer ${token}` } : {}
  },
}

export default authService