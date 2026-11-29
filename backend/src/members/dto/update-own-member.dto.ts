import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateOwnMemberDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsOptional()
    @IsString()
    github_username?: string;
}
