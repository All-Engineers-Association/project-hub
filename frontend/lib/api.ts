import { createClient as createBrowserSupabaseClient } from '@/lib/supabase/client';

export function getApiUrl(): string {
    return process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';
}

export interface ApiFetchOptions extends RequestInit {
    accessToken?: string;
}

export async function apiFetch(path: string, options: ApiFetchOptions = {}): Promise<Response> {
    const { accessToken, headers, ...rest } = options;
    let token = accessToken;

    if (!token && typeof window !== 'undefined') {
        const supabase = createBrowserSupabaseClient();
        const { data } = await supabase.auth.getSession();
        token = data.session?.access_token;
    }

    const requestHeaders = new Headers(headers);
    if (token) {
        requestHeaders.set('Authorization', `Bearer ${token}`);
    }
    if (!requestHeaders.has('Content-Type') && rest.body) {
        requestHeaders.set('Content-Type', 'application/json');
    }

    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return fetch(`${getApiUrl()}${normalizedPath}`, {
        ...rest,
        headers: requestHeaders,
    });
}
