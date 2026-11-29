import { IsIn, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import type { Role } from '../../auth/index.js';

export class UpdateMemberDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    aea_member_id?: string;

    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsOptional()
    @IsIn(['member', 'admin'])
    role?: Role;

    @IsOptional()
    @IsString()
    github_username?: string;

    @IsOptional()
    @IsUUID()
    user_id?: string;
}
