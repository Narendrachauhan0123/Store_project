"use server";

import { AUTH_KEY } from "@auth/index";
import { cookies } from "next/headers";

interface IAuth {}

export async function setAuth(auth: IAuth) {
  cookies().set(AUTH_KEY, JSON.stringify(auth), {
    // httpOnly: false,
    secure: false,
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });
}

export async function removeAuth() {
  return cookies().delete(AUTH_KEY);
}
