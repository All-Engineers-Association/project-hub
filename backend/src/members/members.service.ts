import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import type { Role } from '../auth/index.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import type { CreateMemberDto } from './dto/create-member.dto.js';
import type { UpdateMemberDto } from './dto/update-member.dto.js';
import type { UpdateOwnMemberDto } from './dto/update-own-member.dto.js';

export interface PublicMemberRecord {
    id: string;
    name: string;
    role: Role;
    github_username: string | null;
}

export interface MemberRecord extends PublicMemberRecord {
    user_id: string | null;
    aea_member_id: string;
    created_at: string;
}

const PUBLIC_MEMBER_COLUMNS = 'id, name, role, github_username';
const FULL_MEMBER_COLUMNS = 'id, user_id, aea_member_id, name, role, github_username, created_at';

@Injectable()
export class MembersService {
    constructor(private readonly supabaseService: SupabaseService) {}

    async findAllPublic(): Promise<PublicMemberRecord[]> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .select(PUBLIC_MEMBER_COLUMNS)
            .order('name', { ascending: true });

        if (error) {
            throw new InternalServerErrorException(error.message);
        }

        return data ?? [];
    }

    async findOnePublic(id: string): Promise<PublicMemberRecord> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .select(PUBLIC_MEMBER_COLUMNS)
            .eq('id', id)
            .maybeSingle<PublicMemberRecord>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Member not found');
        }

        return data;
    }

    async findByUserId(userId: string): Promise<MemberRecord> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .select(FULL_MEMBER_COLUMNS)
            .eq('user_id', userId)
            .maybeSingle<MemberRecord>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Member profile not found');
        }

        return data;
    }

    async updateOwn(userId: string, dto: UpdateOwnMemberDto): Promise<MemberRecord> {
        const updates: Partial<Pick<MemberRecord, 'name' | 'github_username'>> = {};
        if (dto.name !== undefined) updates.name = dto.name;
        if (dto.github_username !== undefined) {
            updates.github_username = dto.github_username;
        }

        if (Object.keys(updates).length === 0) {
            return this.findByUserId(userId);
        }

        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .update(updates)
            .eq('user_id', userId)
            .select(FULL_MEMBER_COLUMNS)
            .maybeSingle<MemberRecord>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Member profile not found');
        }

        return data;
    }

    async create(dto: CreateMemberDto): Promise<MemberRecord> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .insert({
                aea_member_id: dto.aea_member_id,
                name: dto.name,
                role: dto.role ?? 'member',
                github_username: dto.github_username ?? null,
                user_id: dto.user_id ?? null,
            })
            .select(FULL_MEMBER_COLUMNS)
            .single<MemberRecord>();

        if (error) {
            if (error.code === '23505') {
                throw new ConflictException('A member with that aea_member_id or user_id already exists');
            }
            throw new InternalServerErrorException(error.message);
        }

        return data;
    }

    async update(id: string, dto: UpdateMemberDto): Promise<MemberRecord> {
        const updates: Partial<MemberRecord> = {};
        if (dto.aea_member_id !== undefined) {
            updates.aea_member_id = dto.aea_member_id;
        }
        if (dto.name !== undefined) updates.name = dto.name;
        if (dto.role !== undefined) updates.role = dto.role;
        if (dto.github_username !== undefined) {
            updates.github_username = dto.github_username;
        }
        if (dto.user_id !== undefined) updates.user_id = dto.user_id;

        if (Object.keys(updates).length === 0) {
            const { data, error } = await this.supabaseService
                .getClient()
                .from('members')
                .select(FULL_MEMBER_COLUMNS)
                .eq('id', id)
                .maybeSingle<MemberRecord>();

            if (error) {
                throw new InternalServerErrorException(error.message);
            }
            if (!data) {
                throw new NotFoundException('Member not found');
            }
            return data;
        }

        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .update(updates)
            .eq('id', id)
            .select(FULL_MEMBER_COLUMNS)
            .maybeSingle<MemberRecord>();

        if (error) {
            if (error.code === '23505') {
                throw new ConflictException('A member with that aea_member_id or user_id already exists');
            }
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Member not found');
        }

        return data;
    }

    async remove(id: string): Promise<{ deleted: true; id: string }> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('members')
            .delete()
            .eq('id', id)
            .select('id')
            .maybeSingle<{ id: string }>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Member not found');
        }

        return { deleted: true, id: data.id };
    }
}
