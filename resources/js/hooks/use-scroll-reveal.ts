import { type RefObject, useEffect } from 'react';

/**
 * Progressive-enhancement scroll reveal hook for marketing sections.
 * Mutates `data-visible` attributes directly (zero React re-renders during scroll)
 * and fires once per `[data-reveal-group]`.
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const groups = Array.from(
            container.querySelectorAll<HTMLElement>('[data-reveal-group]'),
        );
        if (groups.length === 0) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced || typeof IntersectionObserver === 'undefined') {
            for (const group of groups) {
                group.setAttribute('data-visible', 'true');
            }
            return;
        }

        const pending: HTMLElement[] = [];
        const thresholdY = window.innerHeight * 0.92;

        for (const group of groups) {
            if (group.getBoundingClientRect().top < thresholdY) {
                group.setAttribute('data-visible', 'true');
            } else {
                pending.push(group);
            }
        }

        container.setAttribute('data-reveal-ready', 'true');

        if (pending.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    entry.target.setAttribute('data-visible', 'true');
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px',
            },
        );

        for (const group of pending) {
            observer.observe(group);
        }

        return () => observer.disconnect();
    }, [containerRef]);
}
