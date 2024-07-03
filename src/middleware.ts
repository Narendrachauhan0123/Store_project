"use client";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { setToken } from "@auth/token";
import { AUTH_TOKEN } from "./auth";
import Cookies from "js-cookie";
import { cookies } from "next/headers";

const AUTH_ROUTE = [
  "my-wishlist",
  "my-orders",
  "my-profile",
  "saved-addresses",
  "checkout",
];

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const url = request.nextUrl;
  const auth_token = url.searchParams.get("auth_token");
  if (auth_token) {
    url.searchParams.delete("auth_token");
    const res = NextResponse.redirect(new URL(url, request.url));
    res.headers.set(AUTH_TOKEN, auth_token);
    res.cookies.set(AUTH_TOKEN, auth_token);
    return res;
  }
  if (request.cookies.has(AUTH_TOKEN)) {
    const auth = request.cookies.get(AUTH_TOKEN)!.value;
    response.headers.set(AUTH_TOKEN, auth);
    return response;
  }
  const pathname = url.pathname.replace("/", "");
  if (AUTH_ROUTE.includes(pathname)) {
    return NextResponse.redirect(
      new URL(
        "https://app.khanglobalstudies.com?redirect=https://store.khanglobalstudies.com/&isAuth=1&r_slug=" +
          pathname,
        request.url
      )
    );
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
  // matcher: ["/my-wishlist", "/my-orders", "/my-profile", "/saved-addresses"],
};
