"use server";

import { cookies } from "next/headers";

export async function setTokenToCookies(data: string) {
  cookies().set("token", data, {
    httpOnly: true,
    secure: false,
    maxAge: 60 * 60 * 24 * 7, // One week
    path: "/",
  });
}
export async function getTokenFromCookies() {
  return cookies().get("token")?.value;
}

export async function removeTokenFromCookies() {
  return cookies().delete("token");
}

export const parsePrice = (price: number):number => {
  return +price.toFixed(2);
}
