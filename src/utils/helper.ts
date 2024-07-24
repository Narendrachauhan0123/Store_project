import { getToken } from "@api/get-token";
import { STATIC_END_POINT } from "./baseUrl";
import { ORDER_STATUS } from "./constant";

const ENC_KEY = 'HELLO_RAJNISH_SINGH_1_05_1997';
const KGS_WEBSITE = "https://app.khanglobalstudies.com";

export const parsePrice = (price?: number): number => {
  if(!price) return 0;
  return +price.toFixed(2);
}

export const redirectToLogin = (response_slug: string): string => {
  
  return `${KGS_WEBSITE}?redirect=${STATIC_END_POINT}&r_slug=${response_slug}&isAuth=1`
}

export const redirectToDashboard =()=>{
  const  token = getToken()
  console.log(token)
    let url = `${KGS_WEBSITE}`
    if(token){
      url = url+`?auth_token=${token}`
    }
    console.log(url)
  return url
}

export const simpleEncrypt = (plaintext: string):string|null => {
  if (!plaintext) return '';
  if (typeof window === undefined) return null;
  let ciphertext = '';
  const key = ENC_KEY;
  const keyLength = key.length;

  for (let i = 0; i < plaintext.length; i++) {
    let char = plaintext[i];
    let keyChar = key[i % keyLength];
    let encryptedChar = char!.charCodeAt(0) + keyChar!.charCodeAt(0);
    ciphertext += String.fromCharCode(encryptedChar);
  }

  return window.btoa(decodeURIComponent(ciphertext));
}

export const simpleDecrypt = (ciphertext: string):string|null => {
  if (!ciphertext) return '';
  ciphertext = atob(ciphertext);
  let plaintext = '';
  const key = ENC_KEY;
  const keyLength = key.length;

  for (let i = 0; i < ciphertext.length; i++) {
    let char = ciphertext[i];
    let keyChar = key[i % keyLength];
    let decryptedChar = char!.charCodeAt(0) - keyChar!.charCodeAt(0);
    plaintext += String.fromCharCode(decryptedChar);
  }

  return plaintext;
}

export const getOrderStatusData = (orderStatus:number) => {
  const order:any = ORDER_STATUS.find(f => f.value == order.status);
  console.log(order);

  return order;
}