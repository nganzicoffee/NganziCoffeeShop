import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { AfricanMotif, type MotifName } from '@/components/shop/AfricanPattern';
import GoogleReviewCard from '@/components/shop/GoogleReviewCard';
import HomeFeaturedRoastCard, {
    type RoastMeta,
} from '@/components/shop/HomeFeaturedRoastCard';
import RoastFilterTabs from '@/components/shop/RoastFilterTabs';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useShopCurrency } from '@/hooks/use-shop-currency';
import ShopLayout from '@/layouts/shop/ShopLayout';
import { openCartDrawer } from '@/lib/cart-drawer';
import type { Product, ShopSharedProps } from '@/types';

const ROAST_META_BY_SLUG: Record<string, RoastMeta> = {
    'light-roast': {
        notes: ['Honey', 'Red berry', 'Jasmine'],
        fallbackImage: '/assets/images/light-roast.webp',
        shortCopy:
            'Bright, floral, and fruit-forward for slow pour-over mornings.',
        bagScale: 1,
        bagOffsetY: 0,
    },
    'medium-roast': {
        notes: ['Caramel', 'Orange zest', 'Cocoa'],
        fallbackImage: '/assets/images/medium-roast.webp',
        shortCopy: 'Smooth caramel balance built for effortless daily brewing.',
        bagScale: 1,
        bagOffsetY: 0,
    },
    'dark-roast': {
        notes: ['Dark chocolate', 'Molasses', 'Almond'],
        fallbackImage: '/assets/images/dark-roast.webp',
        shortCopy:
            'Deep, velvety body that shines in espresso and French press.',
        bagScale: 1,
        bagOffsetY: 0,
    },
    'arabica-coffee': {
        notes: ['Floral', 'Citrus', 'Caramel'],
        fallbackImage: '/assets/images/light-roast.webp',
        shortCopy:
            'Bright, aromatic single-origin Ugandan Arabica for pour-over and daily drip.',
        bagScale: 1,
        bagOffsetY: 0,
    },
    arabica: {
        notes: ['Floral', 'Citrus', 'Caramel'],
        fallbackImage: '/assets/images/light-roast.webp',
        shortCopy:
            'Bright, aromatic single-origin Ugandan Arabica for pour-over and daily drip.',
        bagScale: 1,
        bagOffsetY: 0,
    },
    'robusta-coffee': {
        notes: ['Dark chocolate', 'Roasted hazelnut', 'Rich crema'],
        fallbackImage: '/assets/images/dark-roast.webp',
        shortCopy:
            'Full-bodied single-origin Ugandan Robusta built for espresso and milk drinks.',
        bagScale: 1,
        bagOffsetY: 0,
    },
    robusta: {
        notes: ['Dark chocolate', 'Roasted hazelnut', 'Rich crema'],
        fallbackImage: '/assets/images/dark-roast.webp',
        shortCopy:
            'Full-bodied single-origin Ugandan Robusta built for espresso and milk drinks.',
        bagScale: 1,
        bagOffsetY: 0,
    },
};

const FALLBACK_PRODUCTS: Product[] = [
    {
        id: -1,
        name: 'Nganzi Light Roast',
        slug: 'light-roast',
        description:
            'A bright and delicate everyday brew with honey, red berry, and jasmine notes.',
        status: 'published',
        featured: true,
        seo_title: null,
        seo_description: null,
        category_id: 1,
        category: { id: 1, name: 'Light Roast', slug: 'light-roast' },
        variants: [],
        images: [],
    },
    {
        id: -2,
        name: 'Nganzi Medium Roast',
        slug: 'medium-roast',
        description:
            'A balanced cup combining caramel sweetness, citrus brightness, and cocoa.',
        status: 'published',
        featured: true,
        seo_title: null,
        seo_description: null,
        category_id: 2,
        category: { id: 2, name: 'Medium Roast', slug: 'medium-roast' },
        variants: [],
        images: [],
    },
    {
        id: -3,
        name: 'Nganzi Dark Roast',
        slug: 'dark-roast',
        description:
            'A rich, bold roast with dark chocolate, molasses, and a lingering finish.',
        status: 'published',
        featured: true,
        seo_title: null,
        seo_description: null,
        category_id: 3,
        category: { id: 3, name: 'Dark Roast', slug: 'dark-roast' },
        variants: [],
        images: [],
    },
];

const CRAFT_PILLARS: { title: string; copy: string; motif: MotifName }[] = [
    {
        title: 'Single-Estate Traceability',
        copy: 'Grown and hand-picked on our 50-acre Komurubuga estate and partner smallholder farms in Western Uganda.',
        motif: 'rockart-vessel',
    },
    {
        title: 'Small-Batch Kampala Roasting',
        copy: 'Roasted fresh in Kampala across Light, Medium, and Dark profiles to protect natural floral, citrus, and cocoa notes.',
        motif: 'rockart-sun',
    },
    {
        title: 'Home Rituals & Export Grade',
        copy: 'Available in 250g, 500g, and 1kg packs—freshly roasted in Kampala for home rituals and international orders.',
        motif: 'rockart-diamond',
    },
];

const EMAIL_ORDER_URL =
    'mailto:nganzicoffeeug@gmail.com?subject=Nganzi%20Coffee%20Order%20Inquiry&body=Hello%20Nganzi%20Coffee%2C%0A%0AI%20would%20like%20to%20place%20an%20order.';

const EMAIL_CORPORATE_URL =
    'mailto:nganzicoffeeug@gmail.com?subject=Corporate%20Gifting%20%26%20Wholesale%20Inquiry&body=Hello%20Nganzi%20Coffee%2C%0A%0AI%20would%20like%20to%20inquire%20about%20corporate%20gifting%20or%20wholesale%20orders.';

const TRIO_SLUGS = ['light-roast', 'medium-roast', 'dark-roast'] as const;
const TRIO_SIZES = ['100g', '250g'] as const;
type TrioSize = (typeof TRIO_SIZES)[number];

function getRoastMeta(product: Product): RoastMeta {
    const direct = ROAST_META_BY_SLUG[product.slug];
    if (direct) return direct;
    const catSlug = product.category?.slug ?? '';
    if (ROAST_META_BY_SLUG[catSlug]) return ROAST_META_BY_SLUG[catSlug];
    return {
        notes: ['Western Uganda', 'Small-batch'],
        fallbackImage: '/assets/images/medium-roast.webp',
        shortCopy:
            product.description ??
            'Single-origin Ugandan coffee roasted fresh in Kampala.',
    };
}

function getFilterSlug(product: Product): string {
    if (product.category?.slug) return product.category.slug;
    return product.slug;
}

export default function Welcome() {
    const { featuredProducts } = usePage<{ featuredProducts?: Product[] }>()
        .props;
    const { formatPrice } = useShopCurrency();
    const { shop } = usePage<{ props: ShopSharedProps }>()
        .props as unknown as ShopSharedProps;
    const currency = shop?.currency ?? 'EUR';

    const [activeFilter, setActiveFilter] = useState<string>('all');
    const [trioSize, setTrioSize] = useState<TrioSize>('250g');
    const [trioState, setTrioState] = useState<'idle' | 'adding' | 'added'>(
        'idle',
    );
    const trioTimerRef = useRef<number | null>(null);
    const flowRef = useRef<HTMLDivElement>(null);

    useScrollReveal(flowRef);

    useEffect(() => {
        return () => {
            if (trioTimerRef.current !== null) {
                window.clearTimeout(trioTimerRef.current);
            }
        };
    }, []);

    const rawProducts: Product[] =
        featuredProducts && featuredProducts.length > 0
            ? featuredProducts
            : FALLBACK_PRODUCTS;

    const products = rawProducts.filter(
        (p) =>
            p.slug !== 'raw-coffee-beans' && p.category?.slug !== 'raw-beans',
    );

    const dynamicCategories: Array<{ key: string; label: string }> = [];
    const seenKeys = new Set<string>();
    for (const product of products) {
        const key = getFilterSlug(product);
        if (!seenKeys.has(key)) {
            seenKeys.add(key);
            dynamicCategories.push({
                key,
                label: product.category?.name ?? product.name,
            });
        }
    }
    const filterItems = [{ key: 'all', label: 'All' }, ...dynamicCategories];

    const filteredProducts =
        activeFilter === 'all'
            ? products
            : products.filter((p) => getFilterSlug(p) === activeFilter);

    const visibleProducts =
        filteredProducts.length > 0 ? filteredProducts : products;

    // Resolve live Light + Medium + Dark variants for the Taste of Uganda Trio
    const trioVariants = TRIO_SLUGS.map((slug) => {
        const match = products.find(
            (p) => p.slug === slug || p.category?.slug === slug,
        );
        if (!match || match.id <= 0) return null;
        return (
            (match.variants ?? []).find(
                (v) =>
                    v.active &&
                    v.stock > 0 &&
                    v.label.toLowerCase().replace(/\s+/g, '') === trioSize,
            ) ?? null
        );
    });
    const trioReady = trioVariants.every(
        (v): v is NonNullable<typeof v> => v !== null,
    );
    const trioTotalMinor = trioReady
        ? trioVariants.reduce((sum, v) => sum + v.price_minor, 0)
        : null;
    const trioEmailUrl = `mailto:nganzicoffeeug@gmail.com?subject=${encodeURIComponent(`Order Inquiry: Taste of Uganda Discovery Trio (3 x ${trioSize})`)}&body=${encodeURIComponent(`Hello Nganzi Coffee,\n\nI would like to order the Taste of Uganda Discovery Trio (3 x ${trioSize}: Light, Medium & Dark Roast).`)}`;

    const handleAddTrio = () => {
        if (!trioReady || trioState === 'adding') return;
        setTrioState('adding');
        router.post(
            '/cart/batch',
            {
                items: trioVariants.map((variant) => ({
                    variant_id: variant.id,
                    quantity: 1,
                })),
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setTrioState('added');
                    openCartDrawer();
                    if (trioTimerRef.current !== null) {
                        window.clearTimeout(trioTimerRef.current);
                    }
                    trioTimerRef.current = window.setTimeout(() => {
                        setTrioState('idle');
                    }, 1800);
                },
                onError: () => setTrioState('idle'),
                onCancel: () => setTrioState('idle'),
            },
        );
    };

    return (
        <ShopLayout bodyClassName="nganzi-home">
            <Head>
                <title>
                    Nganzi Coffee — Single-Origin Ugandan Coffee & Artisanal
                    Roasts
                </title>
                <meta
                    name="description"
                    content="Discover bold, aromatic single-origin coffee from Uganda's volcanic highlands. Hand-picked at Komurubuga Farm and small-batch roasted in Kampala. Shop Light, Medium, and Dark roasts online."
                />
                <meta
                    name="keywords"
                    content="ugandan coffee, single origin coffee, specialty coffee uganda, robusta coffee, arabica coffee, buy coffee online uganda, nganzi coffee, kampala coffee roasters"
                />
                <link rel="canonical" href="/" />
                <meta property="og:type" content="website" />
                <meta
                    property="og:title"
                    content="Nganzi Coffee — Single-Origin Ugandan Coffee & Artisanal Roasts"
                />
                <meta
                    property="og:description"
                    content="Discover bold, aromatic single-origin coffee from Uganda's volcanic highlands. Hand-picked at Komurubuga Farm and small-batch roasted in Kampala."
                />
                <meta
                    property="og:image"
                    content="/assets/images/redesign/hero-cherries.webp"
                />
            </Head>

            {/* 1. HERO */}
            <section className="home-hero" id="home">
                <img
                    className="home-hero-image"
                    src="/assets/images/redesign/hero-cherries.webp"
                    alt="Sunlit crimson and golden coffee cherries ripening on the branch in Western Uganda"
                    fetchPriority="high"
                />
                <div className="home-hero-overlay" aria-hidden="true" />

                <div className="home-hero-inner hero-stagger container">
                    <h1
                        data-hero-item
                        style={
                            {
                                '--delay': '0ms',
                                '--dur': '560ms',
                                '--rise': '14px',
                            } as React.CSSProperties
                        }
                    >
                        Roasted coffee.
                        <br />
                        With African{' '}
                        <span className="script-accent">soul.</span>
                    </h1>

                    <p
                        className="home-hero-lead"
                        data-hero-item
                        style={
                            {
                                '--delay': '90ms',
                                '--dur': '480ms',
                                '--rise': '10px',
                            } as React.CSSProperties
                        }
                    >
                        Hand-picked at Komurubuga Farm in Western Uganda and
                        small-batch roasted in Kampala for bold, aromatic
                        everyday rituals.
                    </p>

                    <div
                        className="home-hero-actions"
                        data-hero-item
                        style={
                            {
                                '--delay': '160ms',
                                '--dur': '440ms',
                                '--rise': '8px',
                            } as React.CSSProperties
                        }
                    >
                        <Link href="/shop" className="button button-amber">
                            Shop Fresh Roasts
                            <svg
                                className="arrow-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path d="M7 17 17 7M7 7h10v10" />
                            </svg>
                        </Link>
                        <a
                            href={EMAIL_ORDER_URL}
                            className="button button-glass"
                        >
                            Order via Email
                            <svg
                                className="arrow-icon"
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                            >
                                <path d="M7 17 17 7M7 7h10v10" />
                            </svg>
                        </a>
                    </div>

                    <div
                        className="home-hero-footer"
                        data-hero-fade
                        style={
                            {
                                '--delay': '210ms',
                                '--dur': '380ms',
                            } as React.CSSProperties
                        }
                    >
                        <nav
                            className="hero-social-links"
                            aria-label="Nganzi Coffee social media"
                        >
                            <a
                                href="https://x.com/nganzicoffee"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Nganzi Coffee on X"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.4l7.3-8.4L1.9 2h6.5l4.4 6.9L18.9 2Zm-1.1 18h1.7L7.4 3.9H5.6L17.8 20Z" />
                                </svg>
                            </a>
                            <a
                                href="https://www.instagram.com/nganzicoffee/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Nganzi Coffee on Instagram"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <rect
                                        x="3"
                                        y="3"
                                        width="18"
                                        height="18"
                                        rx="5"
                                    />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle
                                        className="social-icon-fill"
                                        cx="17.5"
                                        cy="6.8"
                                        r="1"
                                    />
                                </svg>
                            </a>
                            <a
                                href="https://www.tiktok.com/@nganzicoffee"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Nganzi Coffee on TikTok"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M14 3v11.2a4.2 4.2 0 1 1-3.6-4.1v3.2a1.2 1.2 0 1 0 .6 1V3h3c.2 2.2 1.5 3.7 4 4v3.1A8 8 0 0 1 14 8.5" />
                                </svg>
                            </a>
                            <a
                                href="https://www.youtube.com/@nganzicoffee"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Nganzi Coffee on YouTube"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M22 12s0-3.2-.4-4.7a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.5a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.7a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.5a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12Z" />
                                    <path
                                        className="social-icon-cutout"
                                        d="m10 15 5-3-5-3v6Z"
                                    />
                                </svg>
                            </a>
                            <a
                                href="https://www.linkedin.com/company/nganzicoffee/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Nganzi Coffee on LinkedIn"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M5.2 8.5H2V22h3.2V8.5ZM3.6 2A1.9 1.9 0 1 0 3.6 5.8 1.9 1.9 0 0 0 3.6 2ZM22 13.8c0-4.1-2.2-6-5.2-6a4.5 4.5 0 0 0-4 2.2V8.5H9.6V22h3.2v-6.7c0-1.8.3-3.6 2.6-3.6s2.4 2.1 2.4 3.7V22H22v-8.2Z" />
                                </svg>
                            </a>
                        </nav>
                    </div>
                </div>
            </section>

            {/* Continuous seamless editorial flow */}
            <div className="home-flow" ref={flowRef}>
                {/* 2. ORIGIN STORY */}
                <section className="home-origin" id="origin">
                    <div className="home-origin-grid container">
                        <div className="home-origin-copy" data-reveal-group>
                            <AfricanMotif
                                name="rockart-sun"
                                className="home-origin-motif"
                                dataReveal="fade"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                    } as React.CSSProperties
                                }
                            />
                            <h2
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-rise': '14px',
                                        '--reveal-dur': '520ms',
                                    } as React.CSSProperties
                                }
                            >
                                From Uganda’s highlands, every cup carries a{' '}
                                <span className="script-accent">story.</span>
                            </h2>
                            <p
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '75ms',
                                        '--reveal-rise': '10px',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                Since December 1975, Nganzi Quality Investments
                                Ltd has cultivated Arabica and Robusta across 50
                                acres of fertile terrain in Mubende and Kibaale
                                districts at Komurubuga Coffee Farm.
                            </p>
                            <p
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '75ms',
                                        '--reveal-rise': '10px',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                In Lutooro, <strong>“Nganzi”</strong> means{' '}
                                <em>“beloved”</em> or{' '}
                                <em>“something great.”</em> Every roast honors
                                the women, growers, and Ugandan heritage behind
                                your daily cup.
                            </p>

                            <dl
                                className="home-origin-stats"
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '135ms',
                                        '--reveal-rise': '8px',
                                        '--reveal-dur': '440ms',
                                    } as React.CSSProperties
                                }
                            >
                                <div>
                                    <dt>50+ Acres</dt>
                                    <dd>Komurubuga Estate</dd>
                                </div>
                                <div>
                                    <dt>3 Roasts</dt>
                                    <dd>Light, Medium &amp; Dark</dd>
                                </div>
                                <div>
                                    <dt>100%</dt>
                                    <dd>Direct-Trade Traceable</dd>
                                </div>
                            </dl>

                            <Link
                                href="/about"
                                className="text-link"
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '180ms',
                                        '--reveal-rise': '6px',
                                        '--reveal-dur': '400ms',
                                    } as React.CSSProperties
                                }
                            >
                                Read Our Full Story
                                <svg
                                    className="arrow-icon arrow-right"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                            </Link>
                        </div>

                        <div className="home-origin-diptych" data-reveal-group>
                            <figure
                                className="home-diptych-main"
                                data-reveal="clip-up"
                            >
                                <img
                                    src="/assets/images/redesign/origin-hands.webp"
                                    alt="Hands cradling freshly grown coffee cherries at Komurubuga Farm"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>
                            <figure
                                className="home-diptych-inset"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '150ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/images/redesign/founder-joy.webp"
                                    alt="Smiling coffee steward greeting visitors on the farm trail"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>
                        </div>
                    </div>
                </section>

                {/* 3. CRAFT & DISTINCTION */}
                <section className="home-craft" id="craft">
                    <div className="container">
                        <figure
                            className="home-highland-panorama"
                            data-reveal-group
                            data-reveal="panorama"
                        >
                            <img
                                src="/assets/images/redesign/origin-highlands.webp"
                                alt="Sweeping view of Western Uganda's lush coffee-growing highlands and farm road at Komurubuga Farm"
                                loading="lazy"
                                decoding="async"
                            />
                        </figure>

                        <div className="home-craft-top" data-reveal-group>
                            <div
                                className="home-craft-header"
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-rise': '14px',
                                        '--reveal-dur': '520ms',
                                    } as React.CSSProperties
                                }
                            >
                                <h2>
                                    Crafted from soil to{' '}
                                    <span className="script-accent">
                                        roast.
                                    </span>
                                </h2>
                            </div>
                            <div
                                className="home-craft-emblem"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '85ms',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/illustrations/african-coffee-craft.webp"
                                    alt=""
                                    aria-hidden="true"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </div>

                        <div className="home-pillars-grid" data-reveal-group>
                            {CRAFT_PILLARS.map((pillar, index) => (
                                <article
                                    key={pillar.title}
                                    className="home-pillar-card"
                                    data-reveal="rise"
                                    style={
                                        {
                                            '--reveal-delay':
                                                ['0ms', '70ms', '125ms'][
                                                    index
                                                ] ?? '125ms',
                                            '--reveal-rise': '14px',
                                            '--reveal-dur': '460ms',
                                        } as React.CSSProperties
                                    }
                                >
                                    <AfricanMotif
                                        name={pillar.motif}
                                        className="home-pillar-motif"
                                    />
                                    <h3>{pillar.title}</h3>
                                    <p>{pillar.copy}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4. FEATURED COFFEES */}
                <section className="home-coffees" id="coffee">
                    <div className="container">
                        <div className="home-coffees-heading" data-reveal-group>
                            <div
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-rise': '12px',
                                        '--reveal-dur': '480ms',
                                    } as React.CSSProperties
                                }
                            >
                                <h2>
                                    Explore coffee for every{' '}
                                    <span className="script-accent">
                                        ritual.
                                    </span>
                                </h2>
                                <p className="home-coffees-subtitle">
                                    Pick a pack size, add straight to cart, or
                                    order directly via email.
                                </p>
                            </div>

                            <div
                                className="home-coffees-links"
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '80ms',
                                        '--reveal-rise': '8px',
                                        '--reveal-dur': '420ms',
                                    } as React.CSSProperties
                                }
                            >
                                <Link href="/shop" className="text-link">
                                    View All Coffee
                                    <svg
                                        className="arrow-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </Link>
                                <Link href="/coffee" className="text-link">
                                    Roast Guide
                                    <svg
                                        className="arrow-icon arrow-right"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M4 12h15m-6-6 6 6-6 6" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        {dynamicCategories.length > 1 && (
                            <RoastFilterTabs
                                items={filterItems}
                                activeKey={activeFilter}
                                onChange={setActiveFilter}
                                ariaLabel="Filter featured coffees by category"
                            />
                        )}

                        <div
                            className={`home-roast-grid${visibleProducts.length === 1 ? ' is-single' : ''}`}
                            data-reveal-group
                        >
                            {visibleProducts.map((product) => (
                                <HomeFeaturedRoastCard
                                    key={product.id}
                                    product={product}
                                    meta={getRoastMeta(product)}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* 4B. TASTE OF UGANDA DISCOVERY TRIO & GIFTING */}
                <section className="home-gifting" id="gifting">
                    <div className="container">
                        <div className="home-gifting-grid" data-reveal-group>
                            <article
                                className="home-trio-card"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-dur': '500ms',
                                    } as React.CSSProperties
                                }
                            >
                                <div
                                    className="home-trio-bags"
                                    aria-label="Nganzi Light, Medium, and Dark Roast discovery trio"
                                >
                                    <img
                                        src="/assets/images/light-roast.webp"
                                        alt="Light Roast"
                                        className="trio-bag-left"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <img
                                        src="/assets/images/medium-roast.webp"
                                        alt="Medium Roast"
                                        className="trio-bag-center"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <img
                                        src="/assets/images/dark-roast.webp"
                                        alt="Dark Roast"
                                        className="trio-bag-right"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>

                                <div className="home-trio-content">
                                    <h3>Taste of Uganda Discovery Trio</h3>
                                    <p className="home-trio-copy">
                                        Experience our full roasted spectrum in
                                        one set — Light, Medium, and Dark roasts
                                        from Komurubuga Farm. Ideal for gifting
                                        or finding your daily favorite.
                                    </p>

                                    <div
                                        className="home-trio-size-row"
                                        role="group"
                                        aria-label="Discovery trio pack size"
                                    >
                                        {TRIO_SIZES.map((size) => {
                                            const active = trioSize === size;
                                            return (
                                                <button
                                                    key={size}
                                                    type="button"
                                                    aria-pressed={active}
                                                    onClick={() =>
                                                        setTrioSize(size)
                                                    }
                                                    className={`home-size-pill${active ? ' is-active' : ''}`}
                                                >
                                                    3 × {size}
                                                </button>
                                            );
                                        })}
                                        {trioTotalMinor !== null && (
                                            <span className="home-trio-price">
                                                {formatPrice(
                                                    trioTotalMinor,
                                                    currency,
                                                )}
                                            </span>
                                        )}
                                    </div>
                                    <div className="home-trio-actions">
                                        {trioReady ? (
                                            <button
                                                type="button"
                                                disabled={
                                                    trioState === 'adding'
                                                }
                                                onClick={handleAddTrio}
                                                className={`button button-dark${trioState === 'added' ? ' is-added' : ''}`}
                                            >
                                                <span
                                                    className={`btn-label-swap${trioState === 'adding' ? ' is-swapping' : ''}`}
                                                >
                                                    {trioState === 'adding'
                                                        ? 'Adding Trio…'
                                                        : trioState === 'added'
                                                          ? 'Added 3 Packs ✓'
                                                          : 'Add Trio to Cart'}
                                                </span>
                                                <svg
                                                    className="arrow-icon"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M7 17 17 7M7 7h10v10" />
                                                </svg>
                                            </button>
                                        ) : (
                                            <a
                                                href={trioEmailUrl}
                                                className="button button-dark"
                                            >
                                                Order Trio via Email
                                                <svg
                                                    className="arrow-icon"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M7 17 17 7M7 7h10v10" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>

                            <article
                                className="home-corporate-card"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '85ms',
                                        '--reveal-dur': '500ms',
                                    } as React.CSSProperties
                                }
                            >
                                <div className="home-corporate-art">
                                    <img
                                        src="/assets/illustrations/coffee-package.webp"
                                        alt="3D illustration of Ugandan coffee gift pack, roasted beans, and espresso cup"
                                        loading="lazy"
                                        decoding="async"
                                    />
                                </div>
                                <div className="home-corporate-content">
                                    <h3>
                                        Corporate, Café &amp; Export Gifting
                                    </h3>
                                    <p className="home-corporate-copy">
                                        Curated Ugandan coffee gift boxes for
                                        client appreciation and events,
                                        recurring café and hospitality supply,
                                        and export-grade raw Arabica &amp;
                                        Robusta green beans.
                                    </p>
                                    <ul className="home-corporate-list">
                                        <li>
                                            Custom event &amp; corporate gift
                                            packs
                                        </li>
                                        <li>
                                            Hospitality &amp; office roast
                                            supply
                                        </li>
                                        <li>
                                            Uganda &amp; DRC green bean export
                                        </li>
                                    </ul>
                                    <div className="home-pathway-actions">
                                        <a
                                            href={EMAIL_CORPORATE_URL}
                                            className="button button-amber"
                                        >
                                            Inquire via Email
                                            <svg
                                                className="arrow-icon"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                aria-hidden="true"
                                            >
                                                <path d="M7 17 17 7M7 7h10v10" />
                                            </svg>
                                        </a>
                                        <Link
                                            href="/contact#wholesale"
                                            className="text-link"
                                        >
                                            Wholesale &amp; Export
                                            <svg
                                                className="arrow-icon arrow-right"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                aria-hidden="true"
                                            >
                                                <path d="M4 12h15m-6-6 6 6-6 6" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* 5. KOMURUBUGA FARM GALLERY */}
                <section className="home-origin-gallery" id="farm-gallery">
                    <div className="container">
                        <div className="home-gallery-heading" data-reveal-group>
                            <AfricanMotif
                                name="rockart-zigzag"
                                className="home-gallery-motif"
                                dataReveal="fade"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                    } as React.CSSProperties
                                }
                            />
                            <h2
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-rise': '14px',
                                        '--reveal-dur': '520ms',
                                    } as React.CSSProperties
                                }
                            >
                                Grown with care at{' '}
                                <span className="script-accent">origin.</span>
                            </h2>
                            <p
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '80ms',
                                        '--reveal-rise': '10px',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                Patient cultivation, hand-picking at peak
                                ripeness, and lasting community partnerships
                                across Western Uganda.
                            </p>
                        </div>

                        <div className="home-bento-grid" data-reveal-group>
                            <figure
                                className="home-bento-tile is-wide"
                                data-reveal="tile"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/images/redesign/harvest-branch.webp"
                                    alt="Coffee branch heavy with green and ripening red cherries"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>

                            <figure
                                className="home-bento-tile is-narrow"
                                data-reveal="tile"
                                style={
                                    {
                                        '--reveal-delay': '70ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/images/redesign/harvest-cultivation.webp"
                                    alt="Inspecting healthy coffee trees among lush highland rows"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>

                            <figure
                                className="home-bento-tile is-narrow"
                                data-reveal="tile"
                                style={
                                    {
                                        '--reveal-delay': '125ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/images/redesign/farm-walk.webp"
                                    alt="Farmers and guests walking along the sunlit red-earth farm trail"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>

                            <figure
                                className="home-bento-tile is-wide"
                                data-reveal="tile"
                                style={
                                    {
                                        '--reveal-delay': '170ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/images/redesign/harvest-community.webp"
                                    alt="Farmers and visitors gathered around a hillside coffee tree"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </figure>
                        </div>
                    </div>
                </section>

                {/* 5B. FOUNDER & WOMEN GROWERS SPOTLIGHT */}
                <section className="home-people" id="people">
                    <div
                        className="home-people-grid container"
                        data-reveal-group
                    >
                        <figure
                            className="home-people-portrait"
                            data-reveal="clip-up"
                        >
                            <img
                                src="/assets/images/angellah.png"
                                alt="Angella Nyakato, founder of Nganzi Coffee"
                                loading="lazy"
                                decoding="async"
                            />
                            <figcaption>
                                <strong>Angella Nyakato</strong>
                                <span>Founder · Nganzi Coffee</span>
                            </figcaption>
                        </figure>

                        <div className="home-people-copy">
                            <h2
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-rise': '14px',
                                        '--reveal-dur': '520ms',
                                    } as React.CSSProperties
                                }
                            >
                                Founded by Angella. Powered by{' '}
                                <span className="script-accent">
                                    women growers.
                                </span>
                            </h2>
                            <p
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '75ms',
                                        '--reveal-rise': '10px',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                Since December 1975, Angella Nyakato has built
                                Nganzi Coffee on a simple conviction: great
                                Ugandan coffee should create lasting value for
                                the rural communities who cultivate it.
                            </p>
                            <p
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '75ms',
                                        '--reveal-rise': '10px',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                We employ over 50 rural women and partner with
                                contracted women outgrowers across Mubende and
                                Kibaale districts—providing direct market access
                                and practical training in cultivation and
                                post-harvest handling.
                            </p>

                            <dl
                                className="home-people-metrics"
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '135ms',
                                        '--reveal-rise': '8px',
                                        '--reveal-dur': '440ms',
                                    } as React.CSSProperties
                                }
                            >
                                <div>
                                    <dt>50+</dt>
                                    <dd>Rural women employed</dd>
                                </div>
                                <div>
                                    <dt>Mubende &amp; Kibaale</dt>
                                    <dd>Contracted outgrowers</dd>
                                </div>
                                <div>
                                    <dt>Origin to Export</dt>
                                    <dd>Direct farmer training</dd>
                                </div>
                            </dl>

                            <Link
                                href="/about#our-people"
                                className="text-link"
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '180ms',
                                        '--reveal-rise': '6px',
                                        '--reveal-dur': '400ms',
                                    } as React.CSSProperties
                                }
                            >
                                Read Our Story &amp; Impact
                                <svg
                                    className="arrow-icon arrow-right"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* 5C. GOOGLE BUSINESS PROFILE REVIEWS */}
                <GoogleReviewCard variant="home" />

                {/* 6. QUICK ORDERING PATHWAYS */}
                <section className="home-order-cta" id="order-paths">
                    <div
                        className="home-order-grid container"
                        data-reveal-group
                    >
                        <div className="home-order-intro">
                            <h2
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-rise': '14px',
                                        '--reveal-dur': '520ms',
                                    } as React.CSSProperties
                                }
                            >
                                Find your kind of{' '}
                                <span className="script-accent">coffee.</span>
                            </h2>
                            <p
                                data-reveal="rise"
                                style={
                                    {
                                        '--reveal-delay': '75ms',
                                        '--reveal-rise': '10px',
                                        '--reveal-dur': '460ms',
                                    } as React.CSSProperties
                                }
                            >
                                Order online in seconds with no account
                                required, or email our team directly for
                                international shipping and wholesale green bean
                                inquiries.
                            </p>

                            <div
                                className="home-bag-stack"
                                aria-label="Nganzi Light, Medium, and Dark Roast bags"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '135ms',
                                        '--reveal-dur': '500ms',
                                    } as React.CSSProperties
                                }
                            >
                                <img
                                    src="/assets/images/light-roast.webp"
                                    alt="Nganzi Light Roast coffee bag"
                                    className="bag-left"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <img
                                    src="/assets/images/medium-roast.webp"
                                    alt="Nganzi Medium Roast coffee bag"
                                    className="bag-center"
                                    loading="lazy"
                                    decoding="async"
                                />
                                <img
                                    src="/assets/images/dark-roast.webp"
                                    alt="Nganzi Dark Roast coffee bag"
                                    className="bag-right"
                                    loading="lazy"
                                    decoding="async"
                                />
                            </div>
                        </div>

                        <div className="home-pathways">
                            <article
                                className="home-pathway-card"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '0ms',
                                        '--reveal-dur': '500ms',
                                    } as React.CSSProperties
                                }
                            >
                                <h3>Shop Online — No Account Needed</h3>
                                <p>
                                    Pick your roast and pack size (100g–1kg),
                                    order in EUR, and receive international
                                    shipping confirmation by email.
                                </p>
                                <div className="home-pathway-actions">
                                    <Link
                                        href="/shop"
                                        className="button button-dark"
                                    >
                                        Shop Coffee Online
                                        <svg
                                            className="arrow-icon"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            aria-hidden="true"
                                        >
                                            <path d="M7 17 17 7M7 7h10v10" />
                                        </svg>
                                    </Link>
                                    <Link
                                        href="/delivery"
                                        className="text-link"
                                    >
                                        Delivery Info
                                        <svg
                                            className="arrow-icon arrow-right"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            aria-hidden="true"
                                        >
                                            <path d="M4 12h15m-6-6 6 6-6 6" />
                                        </svg>
                                    </Link>
                                </div>
                            </article>

                            <article
                                className="home-pathway-card is-espresso"
                                data-reveal="scale"
                                style={
                                    {
                                        '--reveal-delay': '85ms',
                                        '--reveal-dur': '500ms',
                                    } as React.CSSProperties
                                }
                            >
                                <h3>Order via Email</h3>
                                <p>
                                    Get quick roast recommendations, direct
                                    international order coordination, corporate
                                    gift packs, or bulk green Arabica &amp;
                                    Robusta quotes.
                                </p>
                                <div className="home-pathway-actions">
                                    <a
                                        href={EMAIL_ORDER_URL}
                                        className="button button-amber"
                                    >
                                        Email Our Team
                                        <svg
                                            className="arrow-icon"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            aria-hidden="true"
                                        >
                                            <path d="M7 17 17 7M7 7h10v10" />
                                        </svg>
                                    </a>
                                    <a
                                        href="mailto:nganzicoffeeug@gmail.com"
                                        className="text-link"
                                    >
                                        nganzicoffeeug@gmail.com
                                    </a>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>
            </div>
        </ShopLayout>
    );
}
