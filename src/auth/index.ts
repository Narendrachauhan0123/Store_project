import Cookies from "js-cookie";

export const AUTH_TOKEN = "AUTH_TOKEN";

export function setToken(token: string|null) {
    if(!token) return 
    return Cookies.set(AUTH_TOKEN, token);
  }
  
  export function removeToken() {
    return Cookies.remove(AUTH_TOKEN);
  }