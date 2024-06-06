import Cookies from 'js-cookie';

export const getToken = () => {
  if (typeof window === undefined) {
    return null;
  }
  return Cookies.get('auth_token');
};


export const setAuthToken = (token:string) => {
  if (typeof window === undefined) {
    return null;
  }
  return Cookies.set('auth_token', token);
}