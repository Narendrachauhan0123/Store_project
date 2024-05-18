import { AUTH_KEY, getAuth } from "src/auth";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // console.log({cookie:request.cookies.get(AUTH_KEY)},'------------------------------------------>>>>>>>>>>>>>>>>>>>')
  if (!request.cookies.get(AUTH_KEY)) {
    // console.log(request.cookies.get(AUTH_KEY))
    // console.log(request.nextUrl,"path")
    return NextResponse.redirect(
      new URL(
        "/login?redirect=" + request.nextUrl.pathname.replace("/", ""),
        request.url,
      ),
    );
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/my-wishlist", "/my-orders", "/my-profile", "/saved-addresses"],
};
