import { Link, usePage } from '@inertiajs/react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { XIcon } from 'lucide-react';
import type { CSSProperties } from 'react';
import { useEffect, useState } from 'react';
import {
    getSeasonsGreetingsStorageKey,
    isGreetingPreview,
    shouldShowSeasonsGreetings,
} from '@/lib/seasons-greetings';

const EXCLUDED_PREFIXES = ['/cart', '/checkout', '/orders/', '/track-orders'];

type SnowFlake = {
    left: string;
    size: number;
    duration: number;
    delay: number;
    drift: number;
    opacity: number;
    blur: number;
};

type Sparkle = {
    top: string;
    left: string;
    size: number;
    delay: number;
    duration: number;
    tone: 'gold' | 'light';
};

const BACKDROP_FLAKES: SnowFlake[] = [
    {
        left: '4%',
        size: 6,
        duration: 11.5,
        delay: -2.4,
        drift: 28,
        opacity: 0.72,
        blur: 0.5,
    },
    {
        left: '9%',
        size: 3,
        duration: 14.2,
        delay: -7.1,
        drift: -20,
        opacity: 0.45,
        blur: 0,
    },
    {
        left: '14%',
        size: 8,
        duration: 9.8,
        delay: -4.2,
        drift: 34,
        opacity: 0.8,
        blur: 1.4,
    },
    {
        left: '19%',
        size: 4,
        duration: 12.6,
        delay: -9.5,
        drift: -26,
        opacity: 0.55,
        blur: 0,
    },
    {
        left: '24%',
        size: 5,
        duration: 10.4,
        delay: -1.8,
        drift: 22,
        opacity: 0.65,
        blur: 0.4,
    },
    {
        left: '29%',
        size: 7,
        duration: 8.9,
        delay: -6.3,
        drift: -32,
        opacity: 0.78,
        blur: 1.1,
    },
    {
        left: '34%',
        size: 3,
        duration: 15.0,
        delay: -3.7,
        drift: 18,
        opacity: 0.4,
        blur: 0,
    },
    {
        left: '39%',
        size: 6,
        duration: 11.1,
        delay: -8.6,
        drift: -24,
        opacity: 0.68,
        blur: 0.6,
    },
    {
        left: '44%',
        size: 4,
        duration: 13.4,
        delay: -5.1,
        drift: 30,
        opacity: 0.52,
        blur: 0,
    },
    {
        left: '49%',
        size: 8,
        duration: 9.4,
        delay: -0.9,
        drift: -36,
        opacity: 0.82,
        blur: 1.5,
    },
    {
        left: '53%',
        size: 4,
        duration: 12.9,
        delay: -6.8,
        drift: 24,
        opacity: 0.58,
        blur: 0.3,
    },
    {
        left: '58%',
        size: 6,
        duration: 10.2,
        delay: -3.2,
        drift: -22,
        opacity: 0.7,
        blur: 0.7,
    },
    {
        left: '63%',
        size: 3,
        duration: 14.6,
        delay: -10.4,
        drift: 26,
        opacity: 0.42,
        blur: 0,
    },
    {
        left: '67%',
        size: 7,
        duration: 8.6,
        delay: -4.9,
        drift: -30,
        opacity: 0.76,
        blur: 1.0,
    },
    {
        left: '72%',
        size: 5,
        duration: 11.8,
        delay: -2.1,
        drift: 20,
        opacity: 0.62,
        blur: 0.4,
    },
    {
        left: '76%',
        size: 4,
        duration: 13.7,
        delay: -7.9,
        drift: -18,
        opacity: 0.5,
        blur: 0,
    },
    {
        left: '81%',
        size: 8,
        duration: 9.2,
        delay: -5.5,
        drift: 36,
        opacity: 0.85,
        blur: 1.4,
    },
    {
        left: '85%',
        size: 5,
        duration: 10.9,
        delay: -1.4,
        drift: -28,
        opacity: 0.66,
        blur: 0.5,
    },
    {
        left: '90%',
        size: 3,
        duration: 14.8,
        delay: -8.2,
        drift: 22,
        opacity: 0.44,
        blur: 0,
    },
    {
        left: '94%',
        size: 6,
        duration: 11.3,
        delay: -3.6,
        drift: -24,
        opacity: 0.74,
        blur: 0.8,
    },
    {
        left: '12%',
        size: 5,
        duration: 7.8,
        delay: -4.0,
        drift: 30,
        opacity: 0.6,
        blur: 0.3,
    },
    {
        left: '37%',
        size: 5,
        duration: 7.4,
        delay: -2.7,
        drift: -22,
        opacity: 0.64,
        blur: 0.4,
    },
    {
        left: '61%',
        size: 4,
        duration: 8.1,
        delay: -5.8,
        drift: 26,
        opacity: 0.56,
        blur: 0.2,
    },
    {
        left: '88%',
        size: 7,
        duration: 7.9,
        delay: -1.9,
        drift: -32,
        opacity: 0.75,
        blur: 1.0,
    },
];

const ART_FLAKES: SnowFlake[] = [
    {
        left: '8%',
        size: 4,
        duration: 6.4,
        delay: -1.2,
        drift: 16,
        opacity: 0.88,
        blur: 0,
    },
    {
        left: '16%',
        size: 3,
        duration: 8.2,
        delay: -4.6,
        drift: -12,
        opacity: 0.72,
        blur: 0.2,
    },
    {
        left: '24%',
        size: 5,
        duration: 7.1,
        delay: -2.8,
        drift: 18,
        opacity: 0.92,
        blur: 0.5,
    },
    {
        left: '33%',
        size: 3,
        duration: 9.0,
        delay: -5.4,
        drift: -14,
        opacity: 0.76,
        blur: 0,
    },
    {
        left: '41%',
        size: 4,
        duration: 6.8,
        delay: -0.7,
        drift: 14,
        opacity: 0.84,
        blur: 0.2,
    },
    {
        left: '49%',
        size: 5,
        duration: 7.6,
        delay: -3.9,
        drift: -18,
        opacity: 0.9,
        blur: 0.4,
    },
    {
        left: '57%',
        size: 3,
        duration: 8.8,
        delay: -6.1,
        drift: 12,
        opacity: 0.74,
        blur: 0,
    },
    {
        left: '65%',
        size: 4,
        duration: 6.9,
        delay: -2.1,
        drift: -16,
        opacity: 0.86,
        blur: 0.2,
    },
    {
        left: '73%',
        size: 5,
        duration: 7.4,
        delay: -4.8,
        drift: 16,
        opacity: 0.9,
        blur: 0.5,
    },
    {
        left: '81%',
        size: 3,
        duration: 9.2,
        delay: -1.6,
        drift: -12,
        opacity: 0.7,
        blur: 0,
    },
    {
        left: '89%',
        size: 4,
        duration: 7.2,
        delay: -5.0,
        drift: 14,
        opacity: 0.86,
        blur: 0.3,
    },
    {
        left: '28%',
        size: 4,
        duration: 6.2,
        delay: -3.3,
        drift: -14,
        opacity: 0.82,
        blur: 0.2,
    },
    {
        left: '54%',
        size: 4,
        duration: 6.6,
        delay: -1.9,
        drift: 15,
        opacity: 0.84,
        blur: 0.2,
    },
    {
        left: '77%',
        size: 3,
        duration: 8.4,
        delay: -3.7,
        drift: -15,
        opacity: 0.78,
        blur: 0,
    },
];

const ART_SPARKLES: Sparkle[] = [
    {
        top: '8%',
        left: '55%',
        size: 16,
        delay: 0,
        duration: 2.6,
        tone: 'gold',
    },
    {
        top: '21%',
        left: '36%',
        size: 11,
        delay: 0.7,
        duration: 3.1,
        tone: 'light',
    },
    {
        top: '33%',
        left: '64%',
        size: 13,
        delay: 1.4,
        duration: 2.8,
        tone: 'gold',
    },
    {
        top: '48%',
        left: '27%',
        size: 12,
        delay: 0.4,
        duration: 3.4,
        tone: 'gold',
    },
    {
        top: '56%',
        left: '72%',
        size: 10,
        delay: 1.9,
        duration: 2.5,
        tone: 'light',
    },
    {
        top: '68%',
        left: '44%',
        size: 14,
        delay: 1.1,
        duration: 3.0,
        tone: 'gold',
    },
];

function flakeStyle(flake: SnowFlake): CSSProperties {
    return {
        left: flake.left,
        width: `${flake.size}px`,
        height: `${flake.size}px`,
        opacity: flake.opacity,
        filter: flake.blur > 0 ? `blur(${flake.blur}px)` : undefined,
        animationDuration: `${flake.duration}s`,
        animationDelay: `${flake.delay}s`,
        '--flake-drift': `${flake.drift}px`,
    } as CSSProperties;
}

export default function SeasonsGreetingsModal() {
    const { url } = usePage();
    const pathname = url.split('?')[0];
    const [open, setOpen] = useState(false);

    const isExcluded = EXCLUDED_PREFIXES.some((prefix) =>
        pathname.startsWith(prefix),
    );

    useEffect(() => {
        if (isExcluded || typeof window === 'undefined') {
            return;
        }

        const storage = (() => {
            try {
                return window.localStorage;
            } catch {
                return null;
            }
        })();

        if (
            !shouldShowSeasonsGreetings(
                new Date(),
                window.location.search,
                storage,
            )
        ) {
            return;
        }

        const timer = window.setTimeout(() => {
            setOpen(true);
        }, 550);

        return () => window.clearTimeout(timer);
    }, [isExcluded]);

    const handleDismiss = () => {
        setOpen(false);
        if (typeof window === 'undefined') {
            return;
        }
        if (isGreetingPreview(window.location.search)) {
            return;
        }
        try {
            window.localStorage.setItem(
                getSeasonsGreetingsStorageKey(new Date()),
                'dismissed',
            );
        } catch {
            // Dismissal still closes the dialog when storage is unavailable.
        }
    };

    const handleOpenChange = (nextOpen: boolean) => {
        if (!nextOpen) {
            handleDismiss();
        }
    };

    return (
        <DialogPrimitive.Root open={open} onOpenChange={handleOpenChange}>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="greetings-overlay" />

                <div className="greetings-snow-layer" aria-hidden="true">
                    {BACKDROP_FLAKES.map((flake, index) => (
                        <span
                            key={`bg-${index}`}
                            className="greetings-flake"
                            style={flakeStyle(flake)}
                        />
                    ))}
                </div>

                <DialogPrimitive.Content className="greetings-dialog">
                    <DialogPrimitive.Close
                        className="greetings-close"
                        aria-label="Close Season's Greetings"
                    >
                        <XIcon className="h-4 w-4" aria-hidden="true" />
                    </DialogPrimitive.Close>

                    <div className="greetings-art">
                        <img
                            src="/assets/images/seasons-greetings.webp"
                            alt="Merry Christmas and Happy New Year festive tree illustration"
                            width={960}
                            height={960}
                            decoding="async"
                        />

                        <div className="greetings-art-snow" aria-hidden="true">
                            {ART_FLAKES.map((flake, index) => (
                                <span
                                    key={`art-${index}`}
                                    className="greetings-art-flake"
                                    style={flakeStyle(flake)}
                                />
                            ))}
                        </div>

                        <div
                            className="greetings-art-sparkles"
                            aria-hidden="true"
                        >
                            {ART_SPARKLES.map((sparkle, index) => (
                                <svg
                                    key={`sp-${index}`}
                                    className={`greetings-sparkle${sparkle.tone === 'light' ? ' is-light' : ''}`}
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    style={{
                                        top: sparkle.top,
                                        left: sparkle.left,
                                        width: `${sparkle.size}px`,
                                        height: `${sparkle.size}px`,
                                        animationDelay: `${sparkle.delay}s`,
                                        animationDuration: `${sparkle.duration}s`,
                                    }}
                                >
                                    <path d="M12 1.5 14.3 9.7 22.5 12 14.3 14.3 12 22.5 9.7 14.3 1.5 12 9.7 9.7Z" />
                                </svg>
                            ))}
                        </div>
                    </div>

                    <div className="greetings-body">
                        <div className="greetings-logo greetings-stagger-1">
                            <img
                                src="/assets/images/logo.svg"
                                alt="Nganzi Coffee"
                            />
                        </div>

                        <DialogPrimitive.Title asChild>
                            <h2 className="greetings-title greetings-stagger-2">
                                Warm wishes from{' '}
                                <span className="script-accent">Uganda.</span>
                            </h2>
                        </DialogPrimitive.Title>

                        <DialogPrimitive.Description asChild>
                            <p className="greetings-copy greetings-stagger-3">
                                Thank you for sharing your mornings and coffee
                                rituals with Nganzi Coffee this year. Wishing
                                you and your loved ones a joyful Christmas and a
                                bright, prosperous New Year &mdash; from
                                Komurubuga Farm to your cup.
                            </p>
                        </DialogPrimitive.Description>

                        <p className="greetings-signature greetings-stagger-4">
                            &mdash; The Nganzi Coffee Team
                        </p>

                        <div className="greetings-actions greetings-stagger-5">
                            <Link
                                href="/shop"
                                className="button button-dark greetings-cta"
                                onClick={handleDismiss}
                            >
                                Explore Fresh Roasts
                                <svg
                                    className="arrow-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </Link>
                            <button
                                type="button"
                                className="greetings-dismiss-link"
                                onClick={handleDismiss}
                            >
                                Continue browsing
                            </button>
                        </div>
                    </div>
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}
