import { NextResponse } from 'next/server'
 
// This function can be marked `async` if using `await` inside
export function proxy(request) {
    const path=request.nextUrl.pathname;
    const ispublicPaths =path=== "/login" || path==="/signup";
    
    const token =request.cookies.get('token')?.value || "";
    if(ispublicPaths&&token){
        return NextResponse.redirect(new URL('/profile', request.url))
    }
    if(!ispublicPaths&&!token){
        return NextResponse.redirect(new URL('/login', request.url))
    }

}
 
export const config = {
  matcher: [
    '/profile',
    '/signup',
    '/login',
    
  ]
}