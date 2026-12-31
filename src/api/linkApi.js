import axiosInstance from './axiosInstance';

export const linkApi = {
  createShortLink: (payload) => axiosInstance.post('/api/links', payload),
};

export default linkApi;
