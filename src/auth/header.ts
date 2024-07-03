import { headers } from "next/headers";
import { AUTH_TOKEN } from ".";


export function getToken(): string | null {
  const auth = headers().get(AUTH_TOKEN);
  return auth;
}

