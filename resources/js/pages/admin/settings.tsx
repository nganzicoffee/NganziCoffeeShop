import { Head, useForm } from '@inertiajs/react';
import { formatPrice } from '@/lib/price';
import type { BreadcrumbItem } from '@/types';

type SettingsData = {
    delivery_fee: number;
    free_delivery_above: number;
    delivery_areas: string;
    reservation_hours: number;
    tax_enabled: boolean;
    tax_rate: number;
    tax_inclusive: boolean;
    google_review_url: string;
};

type Props = {
    currency: string;
    adminNotificationRoles?: string[];
    settings: SettingsData & { usd_exchange_rate?: number };
};

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Admin', href: '/admin' },
    { title: 'Store Settings', href: '/admin/settings' },
];

export default function StoreSettings({
    currency,
    adminNotificationRoles = [],
    settings,
}: Props) {
    const form = useForm<SettingsData>({
        delivery_fee: settings.delivery_fee,
        free_delivery_above: settings.free_delivery_above,
        delivery_areas: settings.delivery_areas,
        reservation_hours: settings.reservation_hours,
        tax_enabled: settings.tax_enabled,
        tax_rate: settings.tax_rate,
        tax_inclusive: settings.tax_inclusive,
        google_review_url: settings.google_review_url ?? '',
    });

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put('/admin/settings', { preserveScroll: true });
    }

    return (
        <>
            <Head title="Store Settings — Nganzi Coffee" />
            <main className="min-h-full flex-1 space-y-6 bg-white p-6 md:p-8">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-brown">
                        Store Settings
                    </h1>
                    <p className="mt-1 text-sm text-muted">
                        Delivery rules, stock reservation timeout, tax, and
                        customer reviews.
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="max-w-2xl space-y-6 rounded-xl border border-border bg-white p-6"
                >
                    {/* Currency & Order Notifications Summary */}
                    <section className="space-y-3">
                        <h2 className="border-b border-border pb-2.5 text-sm font-bold text-brown">
                            Store currency &amp; order alerts
                        </h2>
                        <div className="grid gap-3 rounded-lg border border-border bg-cream/40 p-4 text-xs text-brown sm:grid-cols-2">
                            <div>
                                <p className="font-semibold">Active currency</p>
                                <p className="mt-0.5 text-muted">
                                    {currency} — all catalogue prices, delivery
                                    fees, and orders are recorded in {currency}.
                                </p>
                            </div>
                            <div>
                                <p className="font-semibold">
                                    Admin order email alerts
                                </p>
                                <p className="mt-0.5 text-muted">
                                    Sent automatically to staff with roles:{' '}
                                    {adminNotificationRoles.length > 0
                                        ? adminNotificationRoles.join(', ')
                                        : 'Owner / Admin, Order Manager'}
                                    .
                                </p>
                            </div>
                        </div>
                    </section>
                    <section className="space-y-4">
                        <h2 className="border-b border-border pb-2.5 text-sm font-bold text-brown">
                            Delivery
                        </h2>

                        <div className="grid gap-1.5">
                            <label
                                className="text-xs font-semibold text-brown"
                                htmlFor="delivery_fee"
                            >
                                Standard Delivery Fee ({currency} cents)
                            </label>
                            <input
                                id="delivery_fee"
                                type="number"
                                min="0"
                                className="nganzi-input h-9 text-sm"
                                value={form.data.delivery_fee}
                                onChange={(e) =>
                                    form.setData(
                                        'delivery_fee',
                                        Number(e.target.value),
                                    )
                                }
                                required
                            />
                            <p className="text-xs text-muted">
                                Preview:{' '}
                                {formatPrice(
                                    Number(form.data.delivery_fee) || 0,
                                    currency,
                                )}
                            </p>
                            {form.errors.delivery_fee && (
                                <p className="text-xs text-red-600">
                                    {form.errors.delivery_fee}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-1.5">
                            <label
                                className="text-xs font-semibold text-brown"
                                htmlFor="free_delivery_above"
                            >
                                Free Delivery Threshold ({currency} cents)
                            </label>
                            <input
                                id="free_delivery_above"
                                type="number"
                                min="0"
                                className="nganzi-input h-9 text-sm"
                                value={form.data.free_delivery_above}
                                onChange={(e) =>
                                    form.setData(
                                        'free_delivery_above',
                                        Number(e.target.value),
                                    )
                                }
                                required
                            />
                            <p className="text-xs text-muted">
                                {Number(form.data.free_delivery_above) > 0
                                    ? `Preview: free delivery above ${formatPrice(Number(form.data.free_delivery_above), currency)}.`
                                    : '0 disables free delivery.'}
                            </p>
                            {form.errors.free_delivery_above && (
                                <p className="text-xs text-red-600">
                                    {form.errors.free_delivery_above}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-1.5">
                            <label
                                className="text-xs font-semibold text-brown"
                                htmlFor="delivery_areas"
                            >
                                Delivery Areas
                            </label>
                            <textarea
                                id="delivery_areas"
                                rows={3}
                                className="nganzi-input w-full text-sm"
                                value={form.data.delivery_areas}
                                onChange={(e) =>
                                    form.setData(
                                        'delivery_areas',
                                        e.target.value,
                                    )
                                }
                                placeholder="e.g. Germany, Netherlands, United Kingdom, Uganda…"
                            />
                            <p className="text-xs text-muted">
                                Optional comma-separated delivery zones. Leave
                                blank to allow all international destinations.
                            </p>
                            {form.errors.delivery_areas && (
                                <p className="text-xs text-red-600">
                                    {form.errors.delivery_areas}
                                </p>
                            )}
                        </div>

                        <div className="grid gap-1.5">
                            <label
                                className="text-xs font-semibold text-brown"
                                htmlFor="reservation_hours"
                            >
                                Stock Reservation Duration (Hours)
                            </label>
                            <input
                                id="reservation_hours"
                                type="number"
                                min="1"
                                max="720"
                                className="nganzi-input h-9 text-sm"
                                value={form.data.reservation_hours}
                                onChange={(e) =>
                                    form.setData(
                                        'reservation_hours',
                                        Number(e.target.value),
                                    )
                                }
                                required
                            />
                            {form.errors.reservation_hours && (
                                <p className="text-xs text-red-600">
                                    {form.errors.reservation_hours}
                                </p>
                            )}
                        </div>
                    </section>

                    {/* Tax Section */}
                    <section className="space-y-4 border-t border-border pt-5">
                        <h2 className="border-b border-border pb-2.5 text-sm font-bold text-brown">
                            Tax
                        </h2>

                        <div className="flex items-center gap-2.5">
                            <input
                                id="tax_enabled"
                                type="checkbox"
                                className="size-4 rounded border-border text-orange focus:ring-orange"
                                checked={form.data.tax_enabled}
                                onChange={(e) =>
                                    form.setData(
                                        'tax_enabled',
                                        e.target.checked,
                                    )
                                }
                            />
                            <label
                                className="cursor-pointer text-xs font-semibold text-brown"
                                htmlFor="tax_enabled"
                            >
                                Enable tax calculation at checkout
                            </label>
                        </div>

                        <div className="grid gap-1.5">
                            <label
                                className="text-xs font-semibold text-brown"
                                htmlFor="tax_rate"
                            >
                                Tax Rate (%)
                            </label>
                            <input
                                id="tax_rate"
                                type="number"
                                step="0.01"
                                min="0"
                                max="100"
                                className="nganzi-input h-9 text-sm"
                                value={form.data.tax_rate}
                                onChange={(e) =>
                                    form.setData(
                                        'tax_rate',
                                        Number(e.target.value),
                                    )
                                }
                                required
                            />
                            {form.errors.tax_rate && (
                                <p className="text-xs text-red-600">
                                    {form.errors.tax_rate}
                                </p>
                            )}
                        </div>

                        <div className="flex items-center gap-2.5">
                            <input
                                id="tax_inclusive"
                                type="checkbox"
                                className="size-4 rounded border-border text-orange focus:ring-orange"
                                checked={form.data.tax_inclusive}
                                onChange={(e) =>
                                    form.setData(
                                        'tax_inclusive',
                                        e.target.checked,
                                    )
                                }
                            />
                            <label
                                className="cursor-pointer text-xs font-semibold text-brown"
                                htmlFor="tax_inclusive"
                            >
                                Product prices are tax-inclusive
                            </label>
                        </div>
                    </section>

                    {/* Google Reviews Section */}
                    <section className="space-y-4 border-t border-border pt-5">
                        <h2 className="border-b border-border pb-2.5 text-sm font-bold text-brown">
                            Google Reviews
                        </h2>

                        <div className="grid gap-1.5">
                            <label
                                className="text-xs font-semibold text-brown"
                                htmlFor="google_review_url"
                            >
                                Google Business Profile Review URL
                            </label>
                            <input
                                id="google_review_url"
                                type="url"
                                className="nganzi-input h-9 text-sm"
                                value={form.data.google_review_url}
                                onChange={(e) =>
                                    form.setData(
                                        'google_review_url',
                                        e.target.value,
                                    )
                                }
                                placeholder="https://g.page/r/.../review"
                            />
                            <p className="text-xs text-muted">
                                Shown on the homepage, product pages, and
                                delivered-order emails. Leave blank to hide
                                review prompts.
                            </p>
                            {form.data.google_review_url.trim() !== '' && (
                                <a
                                    href={form.data.google_review_url.trim()}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-fit text-xs font-semibold text-orange-hover underline"
                                >
                                    Test review link ↗
                                </a>
                            )}
                            {form.errors.google_review_url && (
                                <p className="text-xs text-red-600">
                                    {form.errors.google_review_url}
                                </p>
                            )}
                        </div>
                    </section>

                    <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                        {form.recentlySuccessful && (
                            <span className="text-xs font-medium text-emerald-700">
                                Saved.
                            </span>
                        )}
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-lg bg-orange px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-orange-hover disabled:opacity-50"
                        >
                            Save Changes
                        </button>
                    </div>
                </form>
            </main>
        </>
    );
}

StoreSettings.layout = { breadcrumbs };
