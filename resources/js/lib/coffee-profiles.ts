import type { Product } from '@/types/shop';

export type CoffeeProfile = {
    roastLevel: number; // 1–5 for roasted coffees, 0 for unroasted green beans
    roastLabel: string;
    notes: string[];
    origin: string;
    species: string;
    bestFor: string;
};

const PROFILES: Record<string, CoffeeProfile> = {
    'light-roast': {
        roastLevel: 2,
        roastLabel: 'Light Roast',
        notes: ['Honey', 'Red berry', 'Jasmine'],
        origin: 'Komurubuga Farm, Western Uganda',
        species: 'Single-Origin Ugandan Arabica',
        bestFor: 'Pour-over, AeroPress, Filter',
    },
    'medium-roast': {
        roastLevel: 3,
        roastLabel: 'Medium Roast',
        notes: ['Caramel', 'Orange zest', 'Cocoa'],
        origin: 'Komurubuga Farm, Western Uganda',
        species: 'Single-Origin Ugandan Roast',
        bestFor: 'French Press, Drip, Everyday Black or Milk',
    },
    'dark-roast': {
        roastLevel: 5,
        roastLabel: 'Dark Roast',
        notes: ['Dark chocolate', 'Molasses', 'Toasted almond'],
        origin: 'Komurubuga Farm, Western Uganda',
        species: 'Bold Ugandan Roast',
        bestFor: 'Espresso, Moka Pot, French Press & Milk',
    },
    'raw-coffee-beans': {
        roastLevel: 0,
        roastLabel: 'Unroasted Green Beans',
        notes: ['Arabica', 'Robusta', 'Farm-Direct'],
        origin: 'Mubende & Kibaale, Western Uganda',
        species: 'Arabica & Robusta Green Beans',
        bestFor: 'Home Roasters, Cafés & Export Trade',
    },
};

export function getCoffeeProfile(
    product: Pick<Product, 'slug' | 'category'>,
): CoffeeProfile | null {
    const direct = PROFILES[product.slug];
    if (direct) return direct;

    const categorySlug = product.category?.slug ?? '';
    if (categorySlug === 'raw-beans') return PROFILES['raw-coffee-beans'];
    if (PROFILES[categorySlug]) return PROFILES[categorySlug];

    return null;
}
