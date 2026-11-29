import { IsIn, IsOptional, IsString } from 'class-validator';
import {
    PROJECT_CATEGORIES,
    PROJECT_STATUSES,
    type ProjectCategory,
    type ProjectStatus,
} from './create-project.dto.js';

export class ListProjectsQueryDto {
    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @IsIn(PROJECT_CATEGORIES)
    category?: ProjectCategory;

    @IsOptional()
    @IsIn(PROJECT_STATUSES)
    status?: ProjectStatus;
}
