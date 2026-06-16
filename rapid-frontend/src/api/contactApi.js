import axiosClient from './axiosClient'

export const submitContactForm = (data) => axiosClient.post('/contact', data)
