import { NextRequest, NextResponse } from 'next/server';

const PUBLIC_ROUTES = ['/auth/login'];

export function proxy( request: NextRequest){
    const token = request.cookies.get('session_token')?.value;
    const {pathname} = request.nextUrl;

    const isPublicRoute = PUBLIC_ROUTES.includes(pathname);

    if(!token && !isPublicRoute){
        return NextResponse.redirect(new URL('/auth/login', request.url));
    }

    if(token && isPublicRoute){
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};