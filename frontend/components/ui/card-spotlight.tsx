'use client';

import React from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';

export function CardSpotlight({
    children,
    radius = 320,
    color = 'rgba(249, 115, 22, 0.16)',
    className,
}: {
    children: React.ReactNode;
    radius?: number;
    color?: string;
    className?: string;
}) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
        const { left, top } = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - left);
        mouseY.set(e.clientY - top);
    }

    const background = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, ${color}, transparent 80%)`;

    return (
        <div
            onMouseMove={handleMouseMove}
            className={cn(
                'group/spotlight relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 sm:p-8',
                className,
            )}
        >
            <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition duration-300 group-hover/spotlight:opacity-100"
                style={{ background }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
}
