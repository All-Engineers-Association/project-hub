import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'AEA Project Hub',
    description:
        'Centralised platform for the All Engineers Association to discover projects, track GitHub activity, and recognise member contributions.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
            <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-100 selection:bg-orange-500/30 selection:text-orange-200">
                {children}
            </body>
        </html>
    );
}
