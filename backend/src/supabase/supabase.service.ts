import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
    private readonly logger = new Logger(SupabaseService.name);
    private readonly client: SupabaseClient | null = null;

    constructor(private readonly configService: ConfigService) {
        const url = this.configService.get<string>('SUPABASE_URL');
        const secretKey = this.configService.get<string>('SUPABASE_SECRET_KEY');

        if (!url || !secretKey) {
            this.logger.warn(
                'SUPABASE_URL or SUPABASE_SECRET_KEY is not set. Supabase queries will fail until configured.',
            );
            return;
        }

        this.client = createClient(url, secretKey, {
            auth: {
                autoRefreshToken: false,
                persistSession: false,
            },
        });
    }

    getClient(): SupabaseClient {
        if (!this.client) {
            throw new InternalServerErrorException(
                'Supabase client is not configured. Check SUPABASE_URL and SUPABASE_SECRET_KEY.',
            );
        }
        return this.client;
    }
}
