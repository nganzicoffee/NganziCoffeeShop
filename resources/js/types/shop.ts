import type {
    Category,
    Product,
    ProductVariant,
    PaginatedProducts,
} from './admin';

export type { Category, Product, ProductVariant, PaginatedProducts };

export type CartUpsellProduct = {
    id: number;
    name: string;
    slug: string;
    image: string | null;
    default_variant: {
        id: number;
        label: string;
        price_minor: number;
        stock: number;
    };
};

export type ShopSharedProps = {
    shop: {
        currency: string;
        usdExchangeRate?: number;
        freeDeliveryAbove?: number;
        googleReviewUrl?: string;
    };
    cartCount: number;
    cartDrawer?: {
        cart: CartSummary;
        upsells: CartUpsellProduct[];
    } | null;
    flash: { toast?: { type: string; message: string } | null };
};

export type ShopProduct = Product & {
    lowestPrice: number | null;
};

export type CartItemData = {
    id: number;
    variant_id: number;
    product: {
        id: number;
        name: string;
        slug: string;
        image: string | null;
        category: string | null;
    };
    variant_label: string;
    grind?: string;
    grind_label?: string;
    price_minor: number;
    quantity: number;
    line_total: number;
    available: boolean;
    in_stock: boolean;
};

export type CartSummary = {
    items: CartItemData[];
    subtotal: number;
    item_count: number;
    warnings: string[];
};
