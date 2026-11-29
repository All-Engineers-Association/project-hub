export type Role = 'admin' | 'member';

export interface AuthenticatedUser {
    id: string;
    email: string | null;
}

export interface AuthenticatedRequest {
    headers: {
        authorization?: string | string[];
    };
    user?: AuthenticatedUser;
}
