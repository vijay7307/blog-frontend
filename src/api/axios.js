import axios from 'axios'
import { readStoredAuth } from '@/utils/auth'

const api = axios.create({
    baseURL: "https://blog-backend-8xsj.onrender.com/api",
    headers: {
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use((config) => {
  const { token } = readStoredAuth()

  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

export const getApiErrorMessage = (
  error,
  fallback = 'Something went wrong. Please try again.',
) => {
  const payload = error?.response?.data

  if (typeof payload === 'string') {
    return payload
  }

  return (
    payload?.message ||
    payload?.error ||
    payload?.errors?.[0]?.message ||
    payload?.errors?.[0]?.msg ||
    error?.message ||
    fallback
  )
}

export default api
