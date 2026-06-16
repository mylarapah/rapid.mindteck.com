import axiosClient from './axiosClient'

export const getServices = () => axiosClient.get('/services')

export const getServiceById = (id) => axiosClient.get(`/services/${id}`)
