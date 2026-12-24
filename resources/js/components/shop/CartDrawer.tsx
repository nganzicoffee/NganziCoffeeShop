import { Link, router, usePage } from '@inertiajs/react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Minus, Plus, ShoppingCart, Trash2, XIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import ShopPrice from '@/components/shop/ShopPrice';
import { useShopCurrency } from '@/hooks/use-shop-currency';
import { subscribeCartDrawer } from '@/lib/cart-drawer';
import type {
    CartItemData,
    CartUpsellProduct,
    ShopSharedProps,
} from '@/types/shop';

const EMPTY_CART = {
    items: [] as CartItemData[],
    subtotal: 0,
    item_count: 0,
    warnings: [] as string[],
};

export default function CartDrawer() {
    const page = usePage<ShopSharedProps>();
    const { url, props } = page;
    const pathname = url.split('?')[0];
    const { formatPrice } = useShopCurrency();

    const currency = props.shop?.currency ?? 'EUR';
    const freeDeliveryAbove = Number(props.shop?.freeDeliveryAbove ?? 0);
    const cart = props.cartDrawer?.cart ?? EMPTY_CART;
    const upsells = props.cartDrawer?.upsells ?? [];

    const [open, setOpen] = useState(false);
    const [busyItemId, setBusyItemId] = useState<number | null>(null);
    const [addingUpsellId, setAddingUpsellId] = useState<number | null>(null);

    useEffect(() => {
        return subscribeCartDrawer(setOpen);
    }, []);

    useEffect(() => {
        if (pathname === '/cart' || pathname === '/checkout') {
            setOpen(false);
        }
    }, [pathname]);

    const cartProductIds = new Set(cart.items.map((item) => item.product.id));
    const visibleUpsells = upsells
        .filter((u) => !cartProductIds.has(u.id))
        .slice(0, 2);

    const hasFreeShippingThreshold = freeDeliveryAbove > 0;
    const freeShippingUnlocked =
        hasFreeShippingThreshold && cart.subtotal >= freeDeliveryAbove;
    const remainingForFreeShipping = hasFreeShippingThreshold
        ? Math.max(0, freeDeliveryAbove - cart.subtotal)
        : 0;
    const shippingProgress = hasFreeShippingThreshold
        ? Math.min(1, Math.max(0, cart.subtotal / freeDeliveryAbove))
        : 0;

    const handleUpdateQty = (item: CartItemData, nextQty: number) => {
        if (busyItemId !== null) return;
        setBusyItemId(item.id);
        router.patch(
            `/cart/${item.id}`,
            { quantity: Math.max(0, nextQty) },
            {
                preserveScroll: true,
                onFinish: () => setBusyItemId(null),
            },
        );
    };

    const handleRemove = (item: CartItemData) => {
        if (busyItemId !== null) return;
        setBusyItemId(item.id);
        router.delete(`/cart/${item.id}`, {
            preserveScroll: true,
            onFinish: () => setBusyItemId(null),
        });
    };

    const handleAddUpsell = (upsell: CartUpsellProduct) => {
        if (addingUpsellId !== null) return;
        setAddingUpsellId(upsell.id);
        router.post(
            '/cart',
            {
                variant_id: upsell.default_variant.id,
                quantity: 1,
                grind: 'whole-bean',
            },
            {
                preserveScroll: true,
                onFinish: () => setAddingUpsellId(null),
            },
        );
    };

    return (
        <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="cart-drawer-overlay" />
                <DialogPrimitive.Content
                    className="cart-drawer-panel"
                    aria-describedby={undefined}
                >
                    {/* Header */}
                    <div className="cart-drawer-header">
                        <DialogPrimitive.Title className="cart-drawer-title">
                            Your Cart
                            {cart.item_count > 0 && (
                                <span className="cart-drawer-count">
                                    {cart.item_count}
                                </span>
                            )}
                        </DialogPrimitive.Title>
                        <DialogPrimitive.Close
                            className="cart-drawer-close"
                            aria-label="Close cart"
                        >
                            <XIcon className="h-4 w-4" aria-hidden="true" />
                        </DialogPrimitive.Close>
                    </div>

                    {/* Shipping progress / international note */}
                    {cart.items.length > 0 && (
                        <div className="cart-drawer-shipping">
                            {hasFreeShippingThreshold ? (
                                <>
                                    <p className="cart-drawer-shipping-text">
                                        {freeShippingUnlocked ? (
                                            <strong>
                                                You&rsquo;ve unlocked free
                                                shipping!
                                            </strong>
                                        ) : (
                                            <>
                                                Spend{' '}
                                                <strong>
                                                    {formatPrice(
                                                        remainingForFreeShipping,
                                                        currency,
                                                    )}
                                                </strong>{' '}
                                                more for free shipping.
                                            </>
                                        )}
                                    </p>
                                    <div
                                        className="cart-drawer-progress-track"
                                        role="progressbar"
                                        aria-valuenow={Math.round(
                                            shippingProgress * 100,
                                        )}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                        aria-label="Free shipping progress"
                                    >
                                        <span
                                            className={`cart-drawer-progress-fill${freeShippingUnlocked ? ' is-complete' : ''}`}
                                            style={{
                                                transform: `scaleX(${shippingProgress})`,
                                            }}
                                        />
                                    </div>
                                </>
                            ) : (
                                <p className="cart-drawer-shipping-text">
                                    Orders recorded in{' '}
                                    <strong>{currency}</strong> &middot;
                                    international shipping quoted by email.
                                </p>
                            )}
                        </div>
                    )}

                    {/* Body */}
                    <div className="cart-drawer-body">
                        {cart.warnings.length > 0 && (
                            <div className="mb-4 space-y-1.5">
                                {cart.warnings.map((warning) => (
                                    <p
                                        key={warning}
                                        className="border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
                                    >
                                        {warning}
                                    </p>
                                ))}
                            </div>
                        )}

                        {cart.items.length === 0 ? (
                            <div className="cart-drawer-empty">
                                <ShoppingCart
                                    size={40}
                                    strokeWidth={1.3}
                                    className="mx-auto mb-3 text-muted"
                                    aria-hidden="true"
                                />
                                <p className="mb-1 text-sm font-semibold text-brown">
                                    Your cart is empty
                                </p>
                                <p className="mb-5 text-xs text-muted">
                                    Fresh small-batch Ugandan coffee awaits.
                                </p>
                                <Link
                                    href="/shop"
                                    onClick={() => setOpen(false)}
                                    className="button button-dark !min-h-[42px] !px-6 !py-2 !text-sm"
                                >
                                    Browse Coffee
                                    <svg
                                        className="arrow-icon"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </Link>
                            </div>
                        ) : (
                            <ul className="cart-drawer-items">
                                {cart.items.map((item) => {
                                    const isBusy = busyItemId === item.id;
                                    return (
                                        <li
                                            key={item.id}
                                            className={`cart-drawer-item${isBusy ? ' opacity-60' : ''}`}
                                        >
                                            <Link
                                                href={`/shop/${item.product.slug}`}
                                                onClick={() => setOpen(false)}
                                                className="cart-drawer-thumb"
                                            >
                                                {item.product.image ? (
                                                    <img
                                                        src={item.product.image}
                                                        alt={item.product.name}
                                                        loading="lazy"
                                                    />
                                                ) : (
                                                    <span className="text-[10px] text-muted">
                                                        No img
                                                    </span>
                                                )}
                                            </Link>

                                            <div className="cart-drawer-item-info">
                                                <div className="flex items-start justify-between gap-2">
                                                    <Link
                                                        href={`/shop/${item.product.slug}`}
                                                        onClick={() =>
                                                            setOpen(false)
                                                        }
                                                        className="cart-drawer-item-name"
                                                    >
                                                        {item.product.name}
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        disabled={isBusy}
                                                        onClick={() =>
                                                            handleRemove(item)
                                                        }
                                                        className="cart-drawer-remove"
                                                        aria-label={`Remove ${item.product.name}`}
                                                    >
                                                        <Trash2
                                                            className="h-3.5 w-3.5"
                                                            aria-hidden="true"
                                                        />
                                                    </button>
                                                </div>

                                                <p className="cart-drawer-item-meta">
                                                    {item.variant_label}
                                                    {item.grind_label
                                                        ? ` · ${item.grind_label}`
                                                        : ''}
                                                </p>

                                                <div className="mt-2.5 flex items-center justify-between gap-3">
                                                    <div className="cart-drawer-qty">
                                                        <button
                                                            type="button"
                                                            disabled={isBusy}
                                                            onClick={() =>
                                                                handleUpdateQty(
                                                                    item,
                                                                    item.quantity -
                                                                        1,
                                                                )
                                                            }
                                                            aria-label="Decrease quantity"
                                                        >
                                                            <Minus
                                                                className="h-3 w-3"
                                                                aria-hidden="true"
                                                            />
                                                        </button>
                                                        <span>
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            disabled={
                                                                isBusy ||
                                                                item.quantity >=
                                                                    10
                                                            }
                                                            onClick={() =>
                                                                handleUpdateQty(
                                                                    item,
                                                                    item.quantity +
                                                                        1,
                                                                )
                                                            }
                                                            aria-label="Increase quantity"
                                                        >
                                                            <Plus
                                                                className="h-3 w-3"
                                                                aria-hidden="true"
                                                            />
                                                        </button>
                                                    </div>

                                                    <span className="cart-drawer-item-price">
                                                        <ShopPrice
                                                            amount={
                                                                item.line_total
                                                            }
                                                            currency={currency}
                                                        />
                                                    </span>
                                                </div>
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}

                        {/* Cross-sell / Upsells */}
                        {visibleUpsells.length > 0 && (
                            <div className="cart-drawer-upsells">
                                <p className="cart-drawer-upsells-title">
                                    You may also like
                                </p>
                                <div className="space-y-2.5">
                                    {visibleUpsells.map((upsell) => {
                                        const isAdding =
                                            addingUpsellId === upsell.id;
                                        return (
                                            <div
                                                key={upsell.id}
                                                className="cart-drawer-upsell-card"
                                            >
                                                <Link
                                                    href={`/shop/${upsell.slug}`}
                                                    onClick={() =>
                                                        setOpen(false)
                                                    }
                                                    className="cart-drawer-upsell-thumb"
                                                >
                                                    {upsell.image ? (
                                                        <img
                                                            src={upsell.image}
                                                            alt={upsell.name}
                                                            loading="lazy"
                                                        />
                                                    ) : (
                                                        <span className="text-[10px] text-muted">
                                                            Coffee
                                                        </span>
                                                    )}
                                                </Link>
                                                <div className="min-w-0 flex-1">
                                                    <Link
                                                        href={`/shop/${upsell.slug}`}
                                                        onClick={() =>
                                                            setOpen(false)
                                                        }
                                                        className="block truncate text-xs font-semibold text-brown hover:text-orange-hover"
                                                    >
                                                        {upsell.name}
                                                    </Link>
                                                    <p className="text-[11px] text-muted">
                                                        {
                                                            upsell
                                                                .default_variant
                                                                .label
                                                        }{' '}
                                                        ·{' '}
                                                        {formatPrice(
                                                            upsell
                                                                .default_variant
                                                                .price_minor,
                                                            currency,
                                                        )}
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    disabled={isAdding}
                                                    onClick={() =>
                                                        handleAddUpsell(upsell)
                                                    }
                                                    className="cart-drawer-upsell-add"
                                                >
                                                    {isAdding
                                                        ? 'Adding…'
                                                        : '+ Add'}
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    {cart.items.length > 0 && (
                        <div className="cart-drawer-footer">
                            <div className="mb-1.5 flex items-center justify-between text-sm">
                                <span className="text-muted">Subtotal</span>
                                <span className="text-base font-bold text-brown">
                                    <ShopPrice
                                        amount={cart.subtotal}
                                        currency={currency}
                                    />
                                </span>
                            </div>
                            <div className="mb-4 flex items-center justify-between text-xs text-muted">
                                <span>Shipping</span>
                                <span>
                                    {freeShippingUnlocked
                                        ? 'Free'
                                        : 'Quoted by email'}
                                </span>
                            </div>
                            <Link
                                href="/checkout"
                                onClick={() => setOpen(false)}
                                className="button button-dark !min-h-[48px] w-full justify-center !text-sm"
                            >
                                Proceed to Checkout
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
                                href="/cart"
                                onClick={() => setOpen(false)}
                                className="cart-drawer-view-link"
                            >
                                View full cart
                            </Link>
                        </div>
                    )}
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}
