import axios, { type AxiosError } from 'axios'
import { useUserStore } from '@/stores/user'

const service = axios.create({
  baseURL:
    import.meta.env.VITE_API_URL ||
    `${window.location.protocol}//${window.location.hostname}:9529/api/v1`,
  timeout: 5000,
})

let isRefreshing = false
let failedQueue: Array<{
  resolve: (value: unknown) => void
  reject: (reason?: unknown) => void
}> = []

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error)
    } else {
      prom.resolve(token)
    }
  })
  failedQueue = []
}

const errHandler = async (error: AxiosError) => {
  const response = error.response
  const userStore = useUserStore()
  if (response) {
    switch (response.status) {
      case 401:
        const originalRequest = error.config
        if (userStore.token && originalRequest) {
          if (isRefreshing) {
            return new Promise((resolve, reject) => {
              failedQueue.push({ resolve, reject })
            })
              .then((token) => {
                originalRequest.headers!.Authorization = `Bearer ${token}`
                return service(originalRequest)
              })
              .catch((err) => {
                return Promise.reject(err)
              })
          }
          isRefreshing = true
          return userStore
            .refreshToken()
            .then((resp) => {
              const newToken = resp.data.accessToken
              originalRequest.headers!.Authorization = `Bearer ${newToken}`
              processQueue(null, newToken)
              return service(originalRequest)
            })
            .catch((refreshError) => {
              processQueue(refreshError, null)
              userStore.logOut()
              return Promise.reject(refreshError)
            })
            .finally(() => {
              isRefreshing = false
            })
        }
        userStore.logOut()
        break
    }
    if (!response.headers['content-type']?.includes('text/html')) {
      throw response.data
    }
  }
  throw error
}

// Request interceptors
service.interceptors.request.use(
  async (config) => {
    // Add X-Access-Token header to every request, you can add other custom headers here
    const token = useUserStore().token
    if (token) {
      config.headers!.Authorization = `Bearer ${token}`
    }
    return config
  },
  // Add Error Handler Below
)

// Response interceptors
service.interceptors.response.use((response) => {
  return response
}, errHandler)

export default service
