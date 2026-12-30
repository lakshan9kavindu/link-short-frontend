import axiosInstance from './axiosInstance';

export const authApi = {
  register: (payload) => axiosInstance.post('/api/auth/register', payload),
};

export default authApi;
