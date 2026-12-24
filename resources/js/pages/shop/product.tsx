import { Head, Link, router, usePage } from '@inertiajs/react';
import ShopLayout from '@/layouts/shop/ShopLayout';
import GoogleReviewCard from '@/components/shop/GoogleReviewCard';
import ProductCard from '@/components/shop/ProductCard';
import ShopPrice from '@/components/shop/ShopPrice';
import { getCoffeeProfile } from '@/lib/coffee-profiles';
import type { Product, ProductVariant, ShopSharedProps } from '@/types/shop';
import {
    ChevronLeft,
    ChevronRight,
    Minus,
    Plus,
    ShoppingCart,
} from 'lucide-react';
import { useState } from 'react';
import { openCartDrawer } from '@/lib/cart-drawer';

const GRIND_OPTIONS = [
    { key: 'whole-bean', label: 'Whole Bean' },
    { key: 'espresso', label: 'Espresso' },
    { key: 'filter', label: 'Filter / Pour-over' },
    { key: 'french-press', label: 'French Press' },
] as const;

type Props = {
    product: Product;
    related: Product[];
};

export default function ProductShow() {
    const { product, related } = usePage<{ props: Props }>()
        .props as unknown as Props;
    const { shop } = usePage<{ props: ShopSharedProps }>()
        .props as unknown as ShopSharedProps;
    const currency = shop?.currency ?? 'EUR';

    const activeVariants = product.variants.filter((v) => v.active);
    const [selectedVariant, setSelectedVariant] =
        useState<ProductVariant | null>(activeVariants[0] ?? null);
    const [quantity, setQuantity] = useState(1);
    const [grind, setGrind] = useState<string>('whole-bean');
    const [adding, setAdding] = useState(false);

    const inStock = selectedVariant ? selectedVariant.stock > 0 : false;
    const maxQty = selectedVariant ? Math.min(selectedVariant.stock, 10) : 1;

    const images = product.images ?? [];
    const mainImage = images[0];
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const activeImage = images[activeImageIndex] ?? mainImage;
    const profile = getCoffeeProfile(product);
    const showGrindSelector = profile.roastLevel > 0;
    const seoTitle = product.seo_title || `${product.name} — Nganzi Coffee`;
    const seoDescription =
        product.seo_description ||
        product.description?.slice(0, 160) ||
        'Single-origin Ugandan coffee by Nganzi Coffee.';

    const productJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description:
            product.description ||
            product.seo_description ||
            'Single-origin Ugandan coffee by Nganzi Coffee.',
        image: product.images?.map((i) => i.url || `/storage/${i.path}`) ?? [],
        brand: {
            '@type': 'Brand',
            name: 'Nganzi Coffee',
        },
        category: product.category?.name,
        offers: selectedVariant
            ? {
                  '@type': 'Offer',
                  priceCurrency: currency,
                  price:
                      currency === 'UGX'
                          ? String(selectedVariant.price_minor)
                          : (selectedVariant.price_minor / 100).toFixed(2),
                  availability: inStock
                      ? 'https://schema.org/InStock'
                      : 'https://schema.org/OutOfStock',
                  url: `/shop/${product.slug}`,
                  itemCondition: 'https://schema.org/NewCondition',
              }
            : undefined,
    };

    return (
        <ShopLayout>
            <Head>
                <title>{seoTitle}</title>
                <meta name="description" content={seoDescription} />
                <link rel="canonical" href={`/shop/${product.slug}`} />
                <meta property="og:type" content="product" />
                <meta property="og:title" content={seoTitle} />
                <meta property="og:description" content={seoDescription} />
                {mainImage && (
                    <meta
                        property="og:image"
                        content={mainImage.url || `/storage/${mainImage.path}`}
                    />
                )}
                <script type="application/ld+json">
                    {JSON.stringify(productJsonLd)}
                </script>
            </Head>

            {/* Breadcrumb */}
            <div className="bg-cream pt-[120px]">
                <nav className="nganzi-container" aria-label="Breadcrumb">
                    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
                        <li>
                            <Link href="/" className="hover:text-orange-hover">
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li>
                            <Link
                                href="/shop"
                                className="hover:text-orange-hover"
                            >
                                Shop
                            </Link>
                        </li>
                        {product.category && (
                            <>
                                <li aria-hidden="true">/</li>
                                <li>
                                    <Link
                                        href={`/shop?category=${product.category.slug}`}
                                        className="hover:text-orange-hover"
                                    >
                                        {product.category.name}
                                    </Link>
                                </li>
                            </>
                        )}
                        <li aria-hidden="true">/</li>
                        <li
                            className="font-semibold text-brown"
                            aria-current="page"
                        >
                            {product.name}
                        </li>
                    </ol>
                </nav>
            </div>

            {/* Product detail */}
            <section className="section-padding bg-cream">
                <div className="nganzi-container">
                    <div className="grid items-stretch gap-8 md:grid-cols-2 lg:gap-12">
                        {/* Images */}
                        <div className="flex h-full flex-col justify-between border border-border bg-white p-6 shadow-[0_14px_36px_rgba(36,23,13,0.07)] sm:p-8">
                            <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden bg-cream p-6 sm:h-[400px]">
                                {activeImage ? (
                                    <img
                                        key={activeImage.id}
                                        src={
                                            activeImage.url ??
                                            `/storage/${activeImage.path}`
                                        }
                                        alt={activeImage.alt ?? product.name}
                                        className="product-main-image-swap max-h-full max-w-full object-contain mix-blend-multiply"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center">
                                        <span className="text-sm text-muted">
                                            No image available
                                        </span>
                                    </div>
                                )}

                                {images.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            className="pdp-gallery-nav is-prev"
                                            aria-label="Previous image"
                                            onClick={() =>
                                                setActiveImageIndex(
                                                    (idx) =>
                                                        (idx -
                                                            1 +
                                                            images.length) %
                                                        images.length,
                                                )
                                            }
                                        >
                                            <ChevronLeft
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <button
                                            type="button"
                                            className="pdp-gallery-nav is-next"
                                            aria-label="Next image"
                                            onClick={() =>
                                                setActiveImageIndex(
                                                    (idx) =>
                                                        (idx + 1) %
                                                        images.length,
                                                )
                                            }
                                        >
                                            <ChevronRight
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <span className="pdp-gallery-counter">
                                            {activeImageIndex + 1} /{' '}
                                            {images.length}
                                        </span>
                                    </>
                                )}
                            </div>
                            {images.length > 1 && (
                                <div className="mt-4 flex gap-3 overflow-x-auto pt-2">
                                    {images.map((img, index) => (
                                        <button
                                            key={img.id}
                                            type="button"
                                            onClick={() =>
                                                setActiveImageIndex(index)
                                            }
                                            className={`flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden border-2 bg-cream p-1.5 transition-[border-color,transform] duration-150 ease-out active:scale-[0.96] ${
                                                activeImageIndex === index
                                                    ? 'border-orange'
                                                    : 'border-border hover:border-orange/60'
                                            }`}
                                            aria-label={`View ${img.alt ?? `product image ${index + 1}`}`}
                                            aria-current={
                                                activeImageIndex === index
                                            }
                                        >
                                            <img
                                                src={
                                                    img.url ??
                                                    `/storage/${img.path}`
                                                }
                                                alt={img.alt ?? product.name}
                                                className="max-h-full max-w-full object-contain mix-blend-multiply"
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <div className="flex h-full flex-col justify-between border border-border bg-white p-6 shadow-[0_14px_36px_rgba(36,23,13,0.07)] sm:p-8">
                            <div>
                                <h1
                                    className="mb-4 text-brown"
                                    style={{
                                        fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                                    }}
                                >
                                    {product.name}
                                </h1>

                                {/* Price + Stock status */}
                                {selectedVariant && (
                                    <div className="mb-6 flex flex-wrap items-center gap-3">
                                        <p className="price text-[1.4rem]">
                                            <ShopPrice
                                                amount={
                                                    selectedVariant.price_minor
                                                }
                                                currency={currency}
                                            />
                                        </p>
                                        <span
                                            className={`inline-flex items-center border px-2.5 py-0.5 text-xs font-semibold ${
                                                selectedVariant.stock <= 0
                                                    ? 'border-border bg-cream/60 text-muted'
                                                    : selectedVariant.stock <= 5
                                                      ? 'border-amber-200 bg-amber-50 text-amber-900'
                                                      : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                            }`}
                                        >
                                            {selectedVariant.stock <= 0
                                                ? 'Out of stock'
                                                : selectedVariant.stock <= 5
                                                  ? `Only ${selectedVariant.stock} left`
                                                  : `In stock · ${selectedVariant.stock} packs`}
                                        </span>
                                    </div>
                                )}

                                {/* Description */}
                                <div className="mb-6 leading-relaxed text-muted">
                                    <p>
                                        {product.description ||
                                            'Single-origin Ugandan coffee roasted for rich aroma and balanced flavour.'}
                                    </p>
                                </div>

                                {/* Structured Coffee Specs */}
                                {profile && (
                                    <dl className="product-spec-grid mb-6">
                                        <div className="product-spec-item">
                                            <dt>Roast Level</dt>
                                            <dd>
                                                {profile.roastLevel > 0 ? (
                                                    <div className="roast-meter-row">
                                                        <span
                                                            className="roast-meter"
                                                            role="img"
                                                            aria-label={`Roast level ${profile.roastLevel} of 5 — ${profile.roastLabel}`}
                                                        >
                                                            {[
                                                                1, 2, 3, 4, 5,
                                                            ].map((step) => (
                                                                <span
                                                                    key={step}
                                                                    className={`roast-meter-dot${step <= profile.roastLevel ? ' is-filled' : ''}`}
                                                                />
                                                            ))}
                                                        </span>
                                                        <span className="roast-meter-label">
                                                            {profile.roastLabel}
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="product-spec-pill">
                                                        Unroasted Green
                                                    </span>
                                                )}
                                            </dd>
                                        </div>

                                        <div className="product-spec-item">
                                            <dt>Tasting Notes</dt>
                                            <dd className="product-spec-notes">
                                                {profile.notes.map((note) => (
                                                    <span
                                                        key={note}
                                                        className="product-spec-pill"
                                                    >
                                                        {note}
                                                    </span>
                                                ))}
                                            </dd>
                                        </div>

                                        <div className="product-spec-item">
                                            <dt>Origin</dt>
                                            <dd>{profile.origin}</dd>
                                        </div>

                                        <div className="product-spec-item">
                                            <dt>Ideal Brew</dt>
                                            <dd>{profile.bestFor}</dd>
                                        </div>
                                    </dl>
                                )}

                                {/* Variant size selector */}
                                {activeVariants.length >= 1 && (
                                    <fieldset className="mb-5">
                                        <legend className="nganzi-label">
                                            Size
                                        </legend>
                                        <div className="flex flex-wrap gap-2">
                                            {activeVariants.map((v) => (
                                                <button
                                                    key={v.id}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedVariant(v);
                                                        setQuantity(1);
                                                    }}
                                                    className={`rounded-none border px-4 py-2 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                                                        selectedVariant?.id ===
                                                        v.id
                                                            ? 'border-orange bg-orange text-brown'
                                                            : 'border-border bg-white text-brown hover:border-orange'
                                                    } ${v.stock <= 0 ? 'line-through opacity-50' : ''}`}
                                                    disabled={v.stock <= 0}
                                                    aria-pressed={
                                                        selectedVariant?.id ===
                                                        v.id
                                                    }
                                                >
                                                    {v.label}
                                                    {v.stock <= 0 &&
                                                        ' — Sold out'}
                                                </button>
                                            ))}
                                        </div>
                                    </fieldset>
                                )}

                                {/* Grind selector */}
                                {showGrindSelector &&
                                    activeVariants.length >= 1 && (
                                        <fieldset className="mb-6">
                                            <legend className="nganzi-label">
                                                Grind
                                            </legend>
                                            <div className="flex flex-wrap gap-2">
                                                {GRIND_OPTIONS.map((option) => {
                                                    const selected =
                                                        grind === option.key;
                                                    return (
                                                        <button
                                                            key={option.key}
                                                            type="button"
                                                            onClick={() =>
                                                                setGrind(
                                                                    option.key,
                                                                )
                                                            }
                                                            aria-pressed={
                                                                selected
                                                            }
                                                            className={`rounded-none border px-3.5 py-2 text-xs font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] ${
                                                                selected
                                                                    ? 'border-brown bg-brown text-cream'
                                                                    : 'border-border bg-white text-brown hover:border-orange'
                                                            }`}
                                                        >
                                                            {option.label}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </fieldset>
                                    )}
                            </div>

                            <div className="mt-auto border-t border-border pt-6">
                                {/* Quantity stepper + Add to cart */}
                                {selectedVariant && inStock && (
                                    <div className="mb-6 flex flex-wrap items-end gap-4">
                                        <div>
                                            <span className="nganzi-label">
                                                Quantity
                                            </span>
                                            <div className="inline-flex h-[48px] items-center border border-border bg-white">
                                                <button
                                                    type="button"
                                                    disabled={quantity <= 1}
                                                    onClick={() =>
                                                        setQuantity((q) =>
                                                            Math.max(1, q - 1),
                                                        )
                                                    }
                                                    className="grid h-full w-11 place-items-center text-brown transition-colors hover:bg-cream disabled:opacity-40"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <Minus
                                                        className="h-3.5 w-3.5"
                                                        aria-hidden="true"
                                                    />
                                                </button>
                                                <span
                                                    className="min-w-[40px] text-center text-sm font-semibold text-brown"
                                                    aria-live="polite"
                                                    aria-label={`Quantity: ${quantity}`}
                                                >
                                                    {quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    disabled={
                                                        quantity >= maxQty
                                                    }
                                                    onClick={() =>
                                                        setQuantity((q) =>
                                                            Math.min(
                                                                maxQty,
                                                                q + 1,
                                                            ),
                                                        )
                                                    }
                                                    className="grid h-full w-11 place-items-center text-brown transition-colors hover:bg-cream disabled:opacity-40"
                                                    aria-label="Increase quantity"
                                                >
                                                    <Plus
                                                        className="h-3.5 w-3.5"
                                                        aria-hidden="true"
                                                    />
                                                </button>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            className="button button-dark !min-h-[48px] flex-1 justify-center rounded-none !px-8 !py-3 disabled:cursor-not-allowed disabled:opacity-50"
                                            disabled={!inStock || adding}
                                            onClick={() => {
                                                if (!selectedVariant) return;
                                                setAdding(true);
                                                router.post(
                                                    '/cart',
                                                    {
                                                        variant_id:
                                                            selectedVariant.id,
                                                        quantity,
                                                        grind: showGrindSelector
                                                            ? grind
                                                            : 'whole-bean',
                                                    },
                                                    {
                                                        preserveScroll: true,
                                                        onSuccess: () =>
                                                            openCartDrawer(),
                                                        onFinish: () =>
                                                            setAdding(false),
                                                    },
                                                );
                                            }}
                                        >
                                            {adding ? 'Adding…' : 'Add to cart'}
                                            <ShoppingCart
                                                className="h-4 w-4"
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </div>
                                )}

                                {/* Stock status */}
                                {selectedVariant && !inStock && (
                                    <div className="alert mb-6 rounded-none">
                                        This variant is currently out of stock.
                                    </div>
                                )}

                                {activeVariants.length === 0 && (
                                    <div className="alert mb-6 rounded-none">
                                        This product is currently unavailable.
                                    </div>
                                )}

                                {/* Custom grind & Delivery note */}
                                <p className="mb-2 text-xs leading-relaxed text-muted">
                                    Need a custom grind or bulk quote? Add a
                                    note at checkout or{' '}
                                    <a
                                        href={`mailto:nganzicoffeeug@gmail.com?subject=${encodeURIComponent(`Grind Options Inquiry: ${product.name}`)}&body=${encodeURIComponent(`Hello Nganzi Coffee,\n\nI have a question about grind options for ${product.name}.`)}`}
                                        className="underline hover:text-orange-hover"
                                    >
                                        email our team
                                    </a>
                                    .
                                </p>
                                <p className="text-sm text-muted">
                                    <Link
                                        href="/delivery"
                                        className="underline hover:text-orange-hover"
                                    >
                                        Delivery information
                                    </Link>
                                    <span className="mx-2 text-border">·</span>
                                    <Link
                                        href="/faq"
                                        className="underline hover:text-orange-hover"
                                    >
                                        FAQ
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Quality & Sourcing Trust Strip */}
                    <div
                        className="product-trust-strip"
                        aria-label="Quality and sourcing highlights"
                    >
                        <div className="product-trust-item">
                            <h3>Single-Estate Uganda</h3>
                            <p>Hand-picked at 50-acre Komurubuga Farm.</p>
                        </div>
                        <div className="product-trust-item">
                            <h3>Small-Batch Kampala Roasted</h3>
                            <p>Roasted fresh to protect natural aroma.</p>
                        </div>
                        <div className="product-trust-item">
                            <h3>50+ Women Growers</h3>
                            <p>
                                Direct rural livelihoods &amp; agronomic
                                training.
                            </p>
                        </div>
                        <div className="product-trust-item">
                            <h3>No Account Needed</h3>
                            <p>
                                Fast guest checkout in EUR with email
                                confirmation.
                            </p>
                        </div>
                    </div>

                    <GoogleReviewCard
                        variant="pdp"
                        productName={product.name}
                    />
                </div>
            </section>

            {/* Related products */}
            {related.length > 0 && (
                <section className="section-padding relative isolate overflow-hidden bg-peach">
                    <div className="container">
                        <div className="section-heading mb-10">
                            <div>
                                <h2>
                                    You might also{' '}
                                    <span className="script-accent">like.</span>
                                </h2>
                            </div>
                        </div>
                        <div className="shop-roast-grid">
                            {related.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </ShopLayout>
    );
}
