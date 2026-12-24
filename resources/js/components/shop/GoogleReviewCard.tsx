import { usePage } from '@inertiajs/react';
import type { ShopSharedProps } from '@/types/shop';

type Props = {
    variant?: 'pdp' | 'home';
    productName?: string;
};

function StarIcon() {
    return (
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path d="M10 1.6l2.47 5 5.53.8-4 3.9.94 5.5L10 14.2l-4.94 2.6.94-5.5-4-3.9 5.53-.8L10 1.6z" />
        </svg>
    );
}

function GoogleMark() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="google-review-g-mark"
            aria-hidden="true"
        >
            <path
                fill="#4285F4"
                d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
            />
            <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
            />
            <path
                fill="#FBBC05"
                d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
            />
            <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
            />
        </svg>
    );
}

function ArrowUpRight() {
    return (
        <svg
            className="arrow-icon"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
        >
            <path d="M7 17 17 7M7 7h10v10" />
        </svg>
    );
}

export default function GoogleReviewCard({
    variant = 'pdp',
    productName,
}: Props) {
    const { shop } = usePage<{ props: ShopSharedProps }>()
        .props as unknown as ShopSharedProps;
    const reviewUrl = (shop?.googleReviewUrl ?? '').trim();

    if (!reviewUrl) {
        return null;
    }

    const starsAndBadge = (
        <div className="google-review-meta">
            <span className="google-review-badge">
                <GoogleMark />
                <span>Google Reviews</span>
            </span>
            <span className="google-review-stars" aria-hidden="true">
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
                <StarIcon />
            </span>
        </div>
    );

    if (variant === 'home') {
        return (
            <section className="home-reviews" id="reviews">
                <div className="container">
                    <div
                        className="google-review-card is-home"
                        data-reveal-group
                    >
                        <div
                            className="google-review-copy"
                            data-reveal="rise"
                            style={
                                {
                                    '--reveal-delay': '0ms',
                                    '--reveal-rise': '12px',
                                    '--reveal-dur': '480ms',
                                } as React.CSSProperties
                            }
                        >
                            {starsAndBadge}
                            <h2>
                                Loved your cup? Share it on{' '}
                                <span className="script-accent">Google.</span>
                            </h2>
                            <p>
                                Every honest review supports our small-batch
                                Kampala roastery and the 50+ women growers
                                behind Nganzi Coffee.
                            </p>
                        </div>

                        <div
                            className="google-review-action"
                            data-reveal="rise"
                            style={
                                {
                                    '--reveal-delay': '90ms',
                                    '--reveal-rise': '10px',
                                    '--reveal-dur': '440ms',
                                } as React.CSSProperties
                            }
                        >
                            <a
                                href={reviewUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="button button-amber"
                            >
                                Leave a Google Review
                                <ArrowUpRight />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <aside
            className="google-review-card is-pdp"
            aria-label="Leave a Google review"
        >
            <div className="google-review-copy">
                {starsAndBadge}
                <h3>
                    {productName
                        ? `Tried ${productName}? Leave us a Google Review.`
                        : 'Tried this roast? Leave us a Google Review.'}
                </h3>
                <p>
                    Your honest review helps fellow coffee lovers discover
                    single-origin Ugandan coffee from Komurubuga Farm.
                </p>
            </div>
            <div className="google-review-action">
                <a
                    href={reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-dark"
                >
                    Leave a Google Review
                    <ArrowUpRight />
                </a>
            </div>
        </aside>
    );
}
