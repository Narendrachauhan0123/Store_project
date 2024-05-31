import Cookies from 'js-cookie';
import { AxiosError } from 'axios';

export const autoErrorHandle = (error: AxiosError) => {
  if (!error) return;
  if (!error.response) return;

  if (error.response && error.response.status == 401) {
    Cookies.remove('auth_token');
    Cookies.remove('user');
  }

  if (!error.response.data) return;

  if (error?.response?.data?.errors) {
    Object.keys(error?.response?.data?.errors).map((e) => {
      if (e == 'attachment') {
        // message.error('Max Size of File is 2.5MB');
      }
      // message.error(e + ' ' + error?.response?.data?.errors[`${e}`]);
    });
  }

  if (error?.response?.data?.data) {
    const errArry1 = error.response.data?.data;
    // Object.keys(errArry1).map((e) => {
    //   message.error(errArry1[e]);
    // });
  }

  if (error.response.data?.message) {
    if (error.response.data.message == 'Unauthenticated.') {
      Cookies.remove('auth_token');
      Cookies.remove('user');
    } else {
      // message.error(error.response.data?.message);
    }
  }

  return;
};
