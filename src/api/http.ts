import { autoErrorHandle } from './error-handling';
import axios from 'axios';
import { getToken, getTokenLocal } from './get-token';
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
    // console.log(token, "header");
    if(token){
      config.headers.Authorization = `Bearer 31053316|Yvi0e84SODjWSMlaK9Mc43qoiMabVQ2MUgyWGVmj098ad855`;
    }else{
      config.headers.Authorization = `Bearer 31053316|Yvi0e84SODjWSMlaK9Mc43qoiMabVQ2MUgyWGVmj098ad855`;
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
