import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import { useShopCurrency } from '@/hooks/use-shop-currency';
import type { Product, ProductVariant, ShopSharedProps } from '@/types';

export type RoastMeta = {
    notes: string[];
    fallbackImage: string;
    shortCopy: string;
    bagScale?: number;
    bagOffsetY?: number;
};

type Props = {
    product: Product;
    meta: RoastMeta;
};

export default function HomeFeaturedRoastCard({ product, meta }: Props) {
    const { formatPrice, currency: displayCurrency } = useShopCurrency();
    const { shop } = usePage<{ props: ShopSharedProps }>()
        .props as unknown as ShopSharedProps;
    const currency = shop?.currency ?? 'UGX';

    const activeVariants = (product.variants ?? []).filter((v) => v.active);
    const [selectedVariantId, setSelectedVariantId] = useState<number>(
        activeVariants.find((v) => v.stock > 0)?.id ??
            activeVariants[0]?.id ??
            0,
    );
    const [cartState, setCartState] = useState<'idle' | 'adding' | 'added'>(
        'idle',
    );
    const addedTimerRef = useRef<number | null>(null);

    useEffect(() => {
        return () => {
            if (addedTimerRef.current !== null) {
                window.clearTimeout(addedTimerRef.current);
            }
        };
    }, []);

    const currentVariant: ProductVariant | undefined =
        activeVariants.find((v) => v.id === selectedVariantId) ??
        activeVariants[0];

    const hasLiveVariants = activeVariants.length > 0;
    const canAddToCart = hasLiveVariants
        ? Boolean(currentVariant && currentVariant.stock > 0)
        : false;
    const currentPrice = currentVariant ? currentVariant.price_minor : null;

    const image = product.images?.[0];
    const imageSrc = image
        ? (image.url ?? `/storage/${image.path}`)
        : meta.fallbackImage;

    const whatsappText = currentVariant
        ? `Hello Nganzi Coffee, I would like to order ${product.name} (${currentVariant.label}).`
        : `Hello Nganzi Coffee, I would like to inquire about ${product.name}.`;
    const whatsappHref = `https://wa.me/256772479456?text=${encodeURIComponent(whatsappText)}`;

    const handleAddToCart = () => {
        if (!currentVariant || !canAddToCart || cartState === 'adding') return;
        setCartState('adding');
        router.post(
            '/cart',
            { variant_id: currentVariant.id, quantity: 1 },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setCartState('added');
                    if (addedTimerRef.current !== null) {
                        window.clearTimeout(addedTimerRef.current);
                    }
                    addedTimerRef.current = window.setTimeout(() => {
                        setCartState('idle');
                    }, 1600);
                },
                onError: () => setCartState('idle'),
                onCancel: () => setCartState('idle'),
            },
        );
    };

    return (
        <article className="home-roast-card">
            <Link
                href={
                    hasLiveVariants
                        ? `/shop/${product.slug}`
                        : `/coffee#${product.slug}`
                }
                className="home-roast-pedestal"
                style={
                    {
                        '--bag-scale': String(meta.bagScale ?? 1),
                        '--bag-offset-y': `${meta.bagOffsetY ?? 0}px`,
                    } as React.CSSProperties
                }
                aria-label={`View ${product.name}`}
            >
                <img
                    src={imageSrc}
                    alt={image?.alt ?? product.name}
                    loading="lazy"
                    decoding="async"
                />
            </Link>

            <div className="home-roast-body">
                <h3>
                    <Link
                        href={
                            hasLiveVariants
                                ? `/shop/${product.slug}`
                                : `/coffee#${product.slug}`
                        }
                    >
                        {product.name}
                    </Link>
                </h3>

                <p className="home-roast-desc">
                    {meta.shortCopy || product.description}
                </p>

                <p className="home-roast-notes-line">
                    {meta.notes.join(' · ')}
                </p>

                {hasLiveVariants && (
                    <div
                        className="home-roast-sizes"
                        role="group"
                        aria-label={`Pack sizes for ${product.name}`}
                    >
                        {activeVariants.map((variant) => {
                            const selected = variant.id === currentVariant?.id;
                            const outOfStock = variant.stock <= 0;
                            return (
                                <button
                                    key={variant.id}
                                    type="button"
                                    disabled={outOfStock}
                                    aria-pressed={selected}
                                    onClick={() =>
                                        setSelectedVariantId(variant.id)
                                    }
                                    className={`home-size-pill${selected ? ' is-active' : ''}`}
                                >
                                    {variant.label}
                                </button>
                            );
                        })}
                    </div>
                )}

                <div className="home-roast-footer">
                    <div className="home-roast-price-row">
                        <span className="home-roast-price">
                            {currentPrice !== null
                                ? formatPrice(currentPrice, currency)
                                : 'Ask for pricing'}
                        </span>
                        {currentVariant && (
                            <span className="home-roast-stock">
                                {currentVariant.stock > 0
                                    ? `${currentVariant.label} · In stock`
                                    : `${currentVariant.label} · Sold out`}
                            </span>
                        )}
                        {displayCurrency === 'USD' && currentPrice !== null && (
                            <span className="home-roast-usd-note">
                                Est. USD · checkout in UGX
                            </span>
                        )}
                    </div>

                    <div className="home-roast-actions">
                        {hasLiveVariants ? (
                            <button
                                type="button"
                                disabled={
                                    !canAddToCart || cartState === 'adding'
                                }
                                onClick={handleAddToCart}
                                className={`button home-roast-add${cartState === 'added' ? ' is-added' : ''}`}
                            >
                                <span
                                    className={`btn-label-swap${cartState === 'adding' ? ' is-swapping' : ''}`}
                                >
                                    {cartState === 'adding'
                                        ? 'Adding…'
                                        : cartState === 'added'
                                          ? 'Added ✓'
                                          : canAddToCart
                                            ? 'Add to Cart'
                                            : 'Sold Out'}
                                </span>
                            </button>
                        ) : (
                            <Link
                                href={`/coffee#${product.slug}`}
                                className="button home-roast-add"
                            >
                                View Roast
                            </Link>
                        )}

                        <a
                            href={whatsappHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="home-roast-wa"
                            aria-label={`Order ${product.name} on WhatsApp`}
                            title="Order on WhatsApp"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}
