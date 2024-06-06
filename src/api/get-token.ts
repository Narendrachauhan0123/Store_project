import Cookies from 'js-cookie';

export const getToken = () => {
  if (typeof window === undefined) {
    return null;
  }
  return Cookies.get('auth_token');
};

export const getTokenLocal = () => {
  if (typeof window === undefined) {
    return null;
  }
  return localStorage.getItem('auth_token');
};


export const setAuthToken = (token:string) => {
  if (typeof window === undefined) {
    return null;
  }
  localStorage.setItem("auth_token", token);
  return Cookies.set('auth_token', token);
}