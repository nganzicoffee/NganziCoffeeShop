import { Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { useShopCurrency } from '@/hooks/use-shop-currency';
import { openCartDrawer } from '@/lib/cart-drawer';
import type { Product, ProductVariant, ShopSharedProps } from '@/types';

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {
    const { formatPrice } = useShopCurrency();
    const { shop } = usePage<{ props: ShopSharedProps }>()
        .props as unknown as ShopSharedProps;
    const currency = shop?.currency ?? 'EUR';

    const activeVariants = product.variants.filter((v) => v.active);
    const inStock = activeVariants.some((v) => v.stock > 0);
    const [selectedVariantId, setSelectedVariantId] = useState<number>(
        activeVariants.find((v) => v.stock > 0)?.id ??
            activeVariants[0]?.id ??
            0,
    );
    const [isAdding, setIsAdding] = useState(false);

    const currentVariant: ProductVariant | undefined =
        activeVariants.find((v) => v.id === selectedVariantId) ??
        activeVariants[0];

    const currentPrice = currentVariant ? currentVariant.price_minor : null;
    const currentVariantInStock = currentVariant
        ? currentVariant.stock > 0
        : false;
    const image = product.images?.[0];
    const hoverImage = product.images?.[1];

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (!currentVariant || !currentVariantInStock || isAdding) return;

        setIsAdding(true);
        router.post(
            '/cart',
            { variant_id: currentVariant.id, quantity: 1 },
            {
                preserveScroll: true,
                onSuccess: () => openCartDrawer(),
                onFinish: () => setIsAdding(false),
            },
        );
    };

    return (
        <article className="shop-roast-card flex h-full flex-col">
            <div className="flex flex-1 flex-col">
                <Link
                    href={`/shop/${product.slug}`}
                    className={`shop-roast-image group block shrink-0 ${hoverImage ? 'has-hover-image' : ''}`}
                    aria-label={`View ${product.name}`}
                >
                    {image ? (
                        <>
                            <img
                                src={image.url ?? `/storage/${image.path}`}
                                alt={image.alt ?? product.name}
                                loading="lazy"
                                className="product-front-image"
                            />
                            {hoverImage && (
                                <img
                                    src={
                                        hoverImage.url ??
                                        `/storage/${hoverImage.path}`
                                    }
                                    alt={
                                        hoverImage.alt ??
                                        `${product.name} — back`
                                    }
                                    loading="lazy"
                                    className="product-hover-image"
                                />
                            )}
                        </>
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-cream">
                            <span className="text-xs text-muted">No image</span>
                        </div>
                    )}
                </Link>

                <div className="shop-roast-copy flex flex-1 flex-col">
                    <h3>
                        <Link
                            href={`/shop/${product.slug}`}
                            className="hover:text-orange-hover"
                        >
                            {product.name}
                        </Link>
                    </h3>
                    <p className="product-card-description text-sm text-muted">
                        {product.description ||
                            'Single-origin Ugandan coffee roasted fresh in Kampala.'}
                    </p>

                    {/* Variant pack size options */}
                    {activeVariants.length > 0 && (
                        <div className="my-2">
                            <p className="mb-1 text-xs font-semibold tracking-wider text-muted uppercase">
                                Select Size
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {activeVariants.map((v) => {
                                    const selected =
                                        v.id === currentVariant?.id;
                                    const outOfStock = v.stock <= 0;
                                    return (
                                        <button
                                            key={v.id}
                                            type="button"
                                            disabled={outOfStock}
                                            aria-pressed={selected}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                setSelectedVariantId(v.id);
                                            }}
                                            className={`rounded-none border px-3 py-1.5 text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                                                selected
                                                    ? 'border-orange bg-orange text-brown'
                                                    : outOfStock
                                                      ? 'cursor-not-allowed border-border/60 bg-cream/50 text-muted/50 line-through'
                                                      : 'border-border bg-white text-brown hover:border-orange'
                                            }`}
                                        >
                                            {v.label}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="mt-auto pt-2">
                        <div className="flex items-center justify-between">
                            <span className="price text-[1.15rem]">
                                {currentPrice !== null
                                    ? formatPrice(currentPrice, currency)
                                    : 'Price on request'}
                            </span>
                            {!inStock && (
                                <span className="badge rounded-none text-[0.65rem] text-muted">
                                    Out of stock
                                </span>
                            )}
                        </div>
                        {currentVariant && (
                            <p className="mt-1 text-xs text-muted">
                                {currentVariant.label} per pack ·{' '}
                                {currentVariant.stock > 0
                                    ? `${currentVariant.stock} packs in stock`
                                    : 'Out of stock'}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-auto px-5 pt-0 pb-5">
                <a
                    href={`mailto:nganzicoffeeug@gmail.com?subject=${encodeURIComponent(`Order Inquiry: ${product.name}`)}&body=${encodeURIComponent(`Hello Nganzi Coffee,\n\nI would like to order ${product.name}.`)}`}
                    className="text-link mb-3 inline-flex items-center gap-3 border-b border-orange pb-1 text-sm"
                    aria-label={`Email to order ${product.name}`}
                >
                    Email to order <span aria-hidden="true">→</span>
                </a>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        disabled={!currentVariantInStock || isAdding}
                        onClick={handleAddToCart}
                        className="button button-dark !min-h-[40px] min-w-0 flex-1 !gap-2 rounded-none !px-3 !py-2 !text-sm whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {isAdding
                            ? 'Adding…'
                            : currentVariantInStock
                              ? 'Add to cart'
                              : 'Sold out'}
                        <svg
                            className="h-4 w-4 shrink-0"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="8" cy="21" r="1" />
                            <circle cx="19" cy="21" r="1" />
                            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                        </svg>
                    </button>
                    <Link
                        href={`/shop/${product.slug}`}
                        className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-none border border-border px-3 text-xs font-bold text-brown transition-[background-color,border-color,color,transform] duration-150 ease-out hover:border-orange hover:bg-peach active:scale-[0.97]"
                        aria-label={`View details for ${product.name}`}
                    >
                        Details
                    </Link>
                </div>
            </div>
        </article>
    );
}
