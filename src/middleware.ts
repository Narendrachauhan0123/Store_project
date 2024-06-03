import { IUser } from "./interfaces/Order.d";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

interface IResponseProp {
  user?: IUser;
  isAuthenticated: boolean;
}

export function getAuth(): IResponseProp {
  const userStr = headers().get("x-user");
  let isAuthenticated = false;
  let user = {} as IUser;
  if (userStr) {
    user = JSON.parse(userStr);
    isAuthenticated = true;
  }
  return { user, isAuthenticated };
}

export async function middleware(request: NextRequest) {
  const authorization = getAuth;
  console.log(authorization)
  if (!authorization) {
    return NextResponse.redirect(
      new URL(
        "/login?redirect=" + request.nextUrl.pathname.replace("/", ""),
        request.url
      )
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/my-wishlist", "/my-orders", "/my-profile", "/saved-addresses"],
};
