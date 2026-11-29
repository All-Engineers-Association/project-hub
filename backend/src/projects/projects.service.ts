import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import type { CreateProjectDto, ProjectCategory, ProjectStatus } from './dto/create-project.dto.js';
import type { ListProjectsQueryDto } from './dto/list-projects-query.dto.js';
import type { UpdateProjectDto } from './dto/update-project.dto.js';

export interface ProjectRecord {
    id: string;
    name: string;
    description: string | null;
    category: ProjectCategory;
    status: ProjectStatus;
    created_at: string;
}

interface RepositoryRow {
    id: string;
    repo_owner: string;
    repo_name: string;
    last_synced_at: string | null;
}

interface AnalyticsRow {
    total_commits: number;
    total_prs: number;
    total_issues: number;
}

interface ActivityRow {
    activity_type: 'commit' | 'pr' | 'issue';
    author_github: string;
    message: string | null;
    occurred_at: string;
}

interface MemberProjectJoinRow {
    member: { name: string; github_username: string | null } | null;
}

export interface ProjectDashboardResponse {
    id: string;
    name: string;
    description: string | null;
    category: ProjectCategory;
    status: ProjectStatus;
    createdAt: string;
    repoOwner: string | null;
    repoName: string | null;
    repository: {
        repoOwner: string;
        repoName: string;
        lastSyncedAt: string | null;
    } | null;
    metrics: {
        totalCommits: number;
        totalPRs: number;
        totalIssues: number;
        contributorCount: number;
    };
    recentActivity: Array<{
        type: 'commit' | 'pr' | 'issue';
        authorGithub: string;
        message: string | null;
        occurredAt: string;
    }>;
    contributors: Array<{
        name: string;
        githubUsername: string | null;
        commitCount: number;
    }>;
}

const PROJECT_COLUMNS = 'id, name, description, category, status, created_at';

@Injectable()
export class ProjectsService {
    constructor(private readonly supabaseService: SupabaseService) {}

    async findAll(query: ListProjectsQueryDto): Promise<ProjectRecord[]> {
        let builder = this.supabaseService
            .getClient()
            .from('projects')
            .select(PROJECT_COLUMNS)
            .order('created_at', { ascending: false });

        if (query.search?.trim()) {
            builder = builder.ilike('name', `%${query.search.trim()}%`);
        }
        if (query.category) {
            builder = builder.eq('category', query.category);
        }
        if (query.status) {
            builder = builder.eq('status', query.status);
        }

        const { data, error } = await builder;
        if (error) {
            throw new InternalServerErrorException(error.message);
        }

        return (data as ProjectRecord[]) ?? [];
    }

    async findOne(id: string): Promise<ProjectRecord> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('projects')
            .select(PROJECT_COLUMNS)
            .eq('id', id)
            .maybeSingle<ProjectRecord>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Project not found');
        }

        return data;
    }

    async getDashboard(id: string): Promise<ProjectDashboardResponse> {
        const project = await this.findOne(id);
        const client = this.supabaseService.getClient();

        const [repoResult, analyticsResult, contributorsResult] = await Promise.all([
            client
                .from('repositories')
                .select('id, repo_owner, repo_name, last_synced_at')
                .eq('project_id', id)
                .maybeSingle<RepositoryRow>(),
            client
                .from('project_analytics')
                .select('total_commits, total_prs, total_issues')
                .eq('project_id', id)
                .maybeSingle<AnalyticsRow>(),
            client.from('member_projects').select('member:members(name, github_username)').eq('project_id', id),
        ]);

        if (repoResult.error) throw new InternalServerErrorException(repoResult.error.message);
        if (analyticsResult.error) throw new InternalServerErrorException(analyticsResult.error.message);
        if (contributorsResult.error) throw new InternalServerErrorException(contributorsResult.error.message);

        const repo = repoResult.data;
        let recentActivities: ActivityRow[] = [];

        if (repo) {
            const { data: activities, error: actErr } = await client
                .from('github_activities')
                .select('activity_type, author_github, message, occurred_at')
                .eq('repository_id', repo.id)
                .order('occurred_at', { ascending: false })
                .limit(10);

            if (actErr) throw new InternalServerErrorException(actErr.message);
            recentActivities = (activities as ActivityRow[]) ?? [];
        }

        const commitCountsByGithub = new Map<string, number>();
        for (const activity of recentActivities) {
            if (activity.activity_type === 'commit') {
                const key = activity.author_github.toLowerCase();
                commitCountsByGithub.set(key, (commitCountsByGithub.get(key) ?? 0) + 1);
            }
        }

        const contributorRows = (contributorsResult.data as unknown as MemberProjectJoinRow[]) ?? [];
        const contributors = contributorRows
            .filter((row): row is { member: { name: string; github_username: string | null } } => row.member !== null)
            .map((row) => ({
                name: row.member.name,
                githubUsername: row.member.github_username,
                commitCount: row.member.github_username
                    ? (commitCountsByGithub.get(row.member.github_username.toLowerCase()) ?? 0)
                    : 0,
            }))
            .sort((a, b) => b.commitCount - a.commitCount);

        return {
            id: project.id,
            name: project.name,
            description: project.description,
            category: project.category,
            status: project.status,
            createdAt: project.created_at,
            repoOwner: repo?.repo_owner ?? null,
            repoName: repo?.repo_name ?? null,
            repository: repo
                ? {
                      repoOwner: repo.repo_owner,
                      repoName: repo.repo_name,
                      lastSyncedAt: repo.last_synced_at,
                  }
                : null,
            metrics: {
                totalCommits: analyticsResult.data?.total_commits ?? 0,
                totalPRs: analyticsResult.data?.total_prs ?? 0,
                totalIssues: analyticsResult.data?.total_issues ?? 0,
                contributorCount: contributors.length,
            },
            recentActivity: recentActivities.map((item) => ({
                type: item.activity_type,
                authorGithub: item.author_github,
                message: item.message,
                occurredAt: item.occurred_at,
            })),
            contributors,
        };
    }

    async create(dto: CreateProjectDto): Promise<ProjectRecord> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('projects')
            .insert({
                name: dto.name,
                description: dto.description ?? null,
                category: dto.category,
                status: dto.status ?? 'Active',
            })
            .select(PROJECT_COLUMNS)
            .single<ProjectRecord>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }

        return data;
    }

    async update(id: string, dto: UpdateProjectDto): Promise<ProjectRecord> {
        const updates: Partial<ProjectRecord> = {};
        if (dto.name !== undefined) updates.name = dto.name;
        if (dto.description !== undefined) updates.description = dto.description;
        if (dto.category !== undefined) updates.category = dto.category;
        if (dto.status !== undefined) updates.status = dto.status;

        if (Object.keys(updates).length === 0) {
            return this.findOne(id);
        }

        const { data, error } = await this.supabaseService
            .getClient()
            .from('projects')
            .update(updates)
            .eq('id', id)
            .select(PROJECT_COLUMNS)
            .maybeSingle<ProjectRecord>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Project not found');
        }

        return data;
    }

    async remove(id: string): Promise<{ deleted: true; id: string }> {
        const { data, error } = await this.supabaseService
            .getClient()
            .from('projects')
            .delete()
            .eq('id', id)
            .select('id')
            .maybeSingle<{ id: string }>();

        if (error) {
            throw new InternalServerErrorException(error.message);
        }
        if (!data) {
            throw new NotFoundException('Project not found');
        }

        return { deleted: true, id: data.id };
    }
}
