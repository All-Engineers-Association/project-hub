import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getApiUrl } from '@/lib/api';

export async function middleware(request: NextRequest) {
    let response = NextResponse.next({ request });

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
                    response = NextResponse.next({ request });
                    cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
                },
            },
        },
    );

    const {
        data: { user },
    } = await supabase.auth.getUser();
    const {
        data: { session },
    } = await supabase.auth.getSession();

    const pathname = request.nextUrl.pathname;
    const isProtected = pathname.startsWith('/dashboard') || pathname.startsWith('/admin');

    if (pathname === '/login' && user && session?.access_token) {
        const dashUrl = request.nextUrl.clone();
        dashUrl.pathname = '/dashboard';
        dashUrl.search = '';
        return NextResponse.redirect(dashUrl);
    }

    if (isProtected && (!user || !session?.access_token)) {
        const loginUrl = request.nextUrl.clone();
        loginUrl.pathname = '/login';
        loginUrl.search = '';
        return NextResponse.redirect(loginUrl);
    }

    if (pathname.startsWith('/admin') && session?.access_token) {
        try {
            const meRes = await fetch(`${getApiUrl()}/members/me`, {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
                cache: 'no-store',
            });

            if (!meRes.ok) {
                const homeUrl = request.nextUrl.clone();
                homeUrl.pathname = '/';
                homeUrl.search = '';
                return NextResponse.redirect(homeUrl);
            }

            const member = (await meRes.json()) as { role?: string };
            if (member.role !== 'admin') {
                const homeUrl = request.nextUrl.clone();
                homeUrl.pathname = '/';
                homeUrl.search = '';
                return NextResponse.redirect(homeUrl);
            }
        } catch {
            const homeUrl = request.nextUrl.clone();
            homeUrl.pathname = '/';
            homeUrl.search = '';
            return NextResponse.redirect(homeUrl);
        }
    }

    return response;
}

export const config = {
    matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
