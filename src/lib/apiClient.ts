import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL||'https://realworld-docs.netlify.app/';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'charset':'utf-8'
    },
});

apiClient.interceptors.request.use(
    (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('jwt_token');

      if (token) {
        config.headers.Authorization = `Token ${token}`;
      }
    }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default apiClient;