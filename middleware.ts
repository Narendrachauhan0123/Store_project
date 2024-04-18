import { AUTH_KEY, getAuth } from 'auth'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function middleware(request: NextRequest) {
    if(!request.cookies.get(AUTH_KEY)){
        console.log(request.cookies.get(AUTH_KEY))
        console.log(request.nextUrl,"path")
        return NextResponse.redirect(new URL('/login?redirect='+request.nextUrl.pathname.replace('/',''), request.url))
    }
    return NextResponse.next()
//   return NextResponse.redirect(new URL('/home', request.url))
}
 
export const config = {
  matcher: '/my-wishlist',
}