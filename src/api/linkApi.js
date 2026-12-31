import axiosInstance from './axiosInstance';

export const linkApi = {
  createShortLink: (payload) => axiosInstance.post('/api/links', payload),
  getLinks: () => axiosInstance.get('/api/links'),
  deleteLink: (id) => axiosInstance.delete(`/api/links/${id}`),
};

export default linkApi;
