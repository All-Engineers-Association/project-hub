import { Controller, Get, UseGuards } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CurrentUser } from './decorators/current-user.decorator.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import type { AuthenticatedUser } from './types/auth.types.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly supabaseService: SupabaseService) {}

    @Get('me')
    @UseGuards(JwtAuthGuard)
    async getMe(@CurrentUser() user: AuthenticatedUser) {
        const { data: member } = await this.supabaseService
            .getClient()
            .from('members')
            .select('id, user_id, aea_member_id, name, role, github_username, created_at')
            .eq('user_id', user.id)
            .maybeSingle();

        return {
            user,
            member: member ?? null,
        };
    }
}
