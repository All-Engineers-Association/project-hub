import { IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export const PROJECT_CATEGORIES = ['Web', 'AI/ML', 'Systems', 'Research'] as const;
export const PROJECT_STATUSES = ['Active', 'Completed', 'On Hold'] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export class CreateProjectDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsIn(PROJECT_CATEGORIES)
    category: ProjectCategory;

    @IsOptional()
    @IsIn(PROJECT_STATUSES)
    status?: ProjectStatus = 'Active';
}
