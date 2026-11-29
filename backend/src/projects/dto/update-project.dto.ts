import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import {
    PROJECT_CATEGORIES,
    PROJECT_STATUSES,
    type ProjectCategory,
    type ProjectStatus,
} from './create-project.dto.js';

export class UpdateProjectDto {
    @IsOptional()
    @IsString()
    @IsNotEmpty()
    name?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsOptional()
    @IsIn(PROJECT_CATEGORIES)
    category?: ProjectCategory;

    @IsOptional()
    @IsIn(PROJECT_STATUSES)
    status?: ProjectStatus;
}
