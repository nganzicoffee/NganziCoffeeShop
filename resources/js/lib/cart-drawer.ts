type CartDrawerListener = (open: boolean) => void;

const listeners = new Set<CartDrawerListener>();

export function openCartDrawer(): void {
    listeners.forEach((listener) => listener(true));
}

export function closeCartDrawer(): void {
    listeners.forEach((listener) => listener(false));
}

export function subscribeCartDrawer(listener: CartDrawerListener): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}
