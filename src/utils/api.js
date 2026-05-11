import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('bagoraUser') || 'null')
  if (user?.token) config.headers.Authorization = `Bearer ${user.token}`
  return config
})

api.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err.response?.data?.message || err.message)
)

export default api
