'use client';

import { useState } from 'react';
import { EmberSpinner } from '@/components/ui/skeleton';
import { createClient } from '@/lib/supabase/client';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!email.trim() || !password) {
            setError('Email and password are required.');
            return;
        }

        setSubmitting(true);
        try {
            const supabase = createClient();
            const { error: signInError } = await supabase.auth.signInWithPassword({
                email: email.trim(),
                password,
            });

            if (signInError) {
                setError(signInError.message);
                return;
            }

            window.location.assign('/dashboard');
        } catch {
            setError('Unable to sign in right now. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-4 py-12">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 sm:p-8">
                <span className="inline-block rounded-md border border-orange-500/30 bg-orange-500/10 px-2.5 py-0.5 text-xs font-medium text-orange-300">
                    AEA Member Access
                </span>
                <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">Sign in to Project Hub</h1>
                <p className="mt-1.5 text-sm text-neutral-400">
                    Use your registered AEA email and password to access your dashboard.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    {error && (
                        <p
                            role="alert"
                            className="rounded-lg border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
                        >
                            {error}
                        </p>
                    )}

                    <div>
                        <label htmlFor="login-email" className="block text-xs font-medium text-neutral-300">
                            Email
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            autoComplete="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="member@aea.org"
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                        />
                    </div>

                    <div>
                        <label htmlFor="login-password" className="block text-xs font-medium text-neutral-300">
                            Password
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            autoComplete="current-password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="mt-1.5 w-full rounded-lg border border-neutral-800 bg-neutral-950 px-3.5 py-2 text-sm text-white placeholder:text-neutral-500 focus:border-orange-500/60 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-orange-500/50 bg-orange-500/20 px-4 py-2.5 text-sm font-semibold text-orange-200 hover:bg-orange-500/30 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {submitting && <EmberSpinner />}
                        <span>{submitting ? 'Signing in…' : 'Sign in'}</span>
                    </button>
                </form>
            </div>
        </section>
    );
}
