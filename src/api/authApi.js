import axiosInstance from './axiosInstance';

export const authApi = {
  register: (payload) => axiosInstance.post('/api/auth/register', payload),
  verifyEmail: (token) => axiosInstance.get('/api/auth/verify', { params: { token } }),
  login: (payload) => axiosInstance.post('/api/auth/login', payload),
};

export default authApi;
