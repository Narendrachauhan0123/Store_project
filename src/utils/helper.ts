import { STATIC_END_POINT } from "./baseUrl";

const ENC_KEY = 'HELLO_RAJNISH_SINGH_1_05_1997';
const KGS_WEBSITE = "https://app.khanglobalstudies.com";

export const parsePrice = (price: number): number => {
  return +price.toFixed(2);
}

export const redirectToLogin = (response_slug: string): string => {
  return `${KGS_WEBSITE}?redirect=${STATIC_END_POINT}&r_slug=${response_slug}&isAuth=1`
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