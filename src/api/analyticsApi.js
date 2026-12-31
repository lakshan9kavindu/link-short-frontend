import axiosInstance from './axiosInstance';

export const analyticsApi = {
  getSummary: () => axiosInstance.get('/api/analytics/summary'),
};

export default analyticsApi;
