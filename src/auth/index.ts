export const AUTH_KEY = "auth_token";

import clientCookies from "js-cookie";
import { Auth } from "@auth/provider";

async function getCookie(name: string) {
  if (typeof document === "undefined") {
    const { cookies } = await import("next/headers");
    return cookies().get(name)?.value;
  }
  return clientCookies.get(name);
}

export async function getAuth(): Promise<Auth | null> {
  const cookie = await getCookie(AUTH_KEY);
  if (!cookie) return null;
  return JSON.parse(cookie);
}
