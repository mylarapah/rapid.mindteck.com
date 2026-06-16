import axiosClient from './axiosClient'

export const getCaseStudies = () => axiosClient.get('/case-studies')

export const getCaseStudyById = (id) => axiosClient.get(`/case-studies/${id}`)
