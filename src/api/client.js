import axios from "axios"

export const api = axios.create({
    baseURL: "https://dummyjson.com",
    timeout: 8000,
})

// Request interceptor — attach a token if you have one
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

// Response interceptor — normalise errors (no optional chaining)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (axios.isCancel(error)) return Promise.reject(error)

        let message = "Something went wrong"
        if (error && error.response && error.response.data && error.response.data.message) {
            message = error.response.data.message
        } else if (error && error.message) {
            message = error.message
        }

        return Promise.reject(new Error(message))
    }
)