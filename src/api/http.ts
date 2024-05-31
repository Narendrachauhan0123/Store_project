import { autoErrorHandle } from './error-handling';
import axios from 'axios';
import { getToken } from './get-token';

export const BASE_URL = "https://admin3.khanglobalstudies.com/api/";

const http = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
});

http.interceptors.request.use(
  (config: any) => {
    const token = getToken();
    if(token){
      config.headers.Authorization = `Bearer ${token ? token : ''}`;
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
