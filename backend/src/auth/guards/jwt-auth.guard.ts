import { Injectable, UnauthorizedException, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { SupabaseService } from '../../supabase/supabase.service.js';
import type { AuthenticatedRequest } from '../types/auth.types.js';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private readonly supabaseService: SupabaseService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        const rawAuth = request.headers.authorization;
        const authHeader = Array.isArray(rawAuth) ? rawAuth[0] : rawAuth;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedException('Missing or invalid Authorization header');
        }

        const token = authHeader.slice('Bearer '.length).trim();
        if (!token) {
            throw new UnauthorizedException('Missing bearer token');
        }

        const { data, error } = await this.supabaseService.getClient().auth.getUser(token);

        if (error || !data.user) {
            throw new UnauthorizedException('Invalid or expired token');
        }

        request.user = {
            id: data.user.id,
            email: data.user.email ?? null,
        };

        return true;
    }
}
