import { usePage } from '@inertiajs/react';
import { formatPrice as formatCurrencyPrice } from '@/lib/price';

export function useShopCurrency() {
    const { shop } = usePage<{
        shop: { currency: string; usdExchangeRate?: number };
    }>().props;
    const currency = shop?.currency ?? 'EUR';

    return {
        currency,
        canShowUsd: false,
        setCurrency: () => {},
        formatPrice: (minorUnits: number, sourceCurrency?: string) => {
            return formatCurrencyPrice(minorUnits, sourceCurrency ?? currency);
        },
    };
}
