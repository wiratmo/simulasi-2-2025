import axios from "axios";

export const baseUrl = axios.create({
    baseURL: 'http://192.168.106.99/api/v1'
})

baseUrl.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')

    config.headers.Authorization = `Bearer ${token}`

    return config
})