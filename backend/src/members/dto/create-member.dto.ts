import { IsIn, IsNotEmpty, IsOptional, IsString, IsUUID } from 'class-validator';
import type { Role } from '../../auth/index.js';

export class CreateMemberDto {
    @IsString()
    @IsNotEmpty()
    aea_member_id: string;

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsIn(['member', 'admin'])
    role?: Role = 'member';

    @IsOptional()
    @IsString()
    github_username?: string;

    @IsOptional()
    @IsUUID()
    user_id?: string;
}
