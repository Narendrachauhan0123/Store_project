import { autoErrorHandle } from './error-handling';
import axios from 'axios';
import { getTokenLocal } from './get-token';
import BASE_URL from '@utils/baseUrl';

const http = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use(
  async (config: any) => {
    const token = getTokenLocal();
    if(token){
      config.headers.Authorization = `Bearer 31313549|v0MnWEOWgJ3VliCiI5eMI8Iu0nIoG2rwQaW4wmKNb906a8fd`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

http.interceptors.response.use(
  response => {
      return response;
  },
  async err => {
    autoErrorHandle(err);
      throw err;
  }
);

export default http;
