import {
    ForbiddenException,
    Injectable,
    UnauthorizedException,
    type CanActivate,
    type ExecutionContext,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { SupabaseService } from '../../supabase/supabase.service.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import type { AuthenticatedRequest, Role } from '../types/auth.types.js';

@Injectable()
export class RolesGuard implements CanActivate {
    constructor(
        private readonly reflector: Reflector,
        private readonly supabaseService: SupabaseService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const requiredRoles = this.reflector.getAllAndOverride<Role[] | undefined>(ROLES_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        if (!requiredRoles || requiredRoles.length === 0) {
            return true;
        }

        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        const userId = request.user?.id;
        if (!userId) {
            throw new UnauthorizedException('Authentication required');
        }

        const { data: member, error } = await this.supabaseService
            .getClient()
            .from('members')
            .select('role')
            .eq('user_id', userId)
            .maybeSingle<{ role: Role }>();

        if (error || !member) {
            throw new UnauthorizedException('Member profile is not linked');
        }

        if (!requiredRoles.includes(member.role)) {
            throw new ForbiddenException('Insufficient role permissions');
        }

        return true;
    }
}
