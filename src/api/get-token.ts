import Cookies from 'js-cookie';

export const getToken = () => {
  if (typeof window === undefined) {
    return null;
  }
  return Cookies.get('auth_token');
};

export const getUser = ():any|undefined|null => {
  if (typeof window === undefined) {
    return null;
  }
  const user = Cookies.get('user');
  return user ? JSON.parse(user) : {};
};