import axiosClient from './axiosClient'

export const getJobs = () => axiosClient.get('/careers')

export const applyForJob = (jobId, data) =>
  axiosClient.post(`/careers/${jobId}/apply`, data)
