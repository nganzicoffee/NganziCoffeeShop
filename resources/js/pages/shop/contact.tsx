import { Head, useForm, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import InputError from '@/components/input-error';
import { Input } from '@/components/ui/input';
import ShopLayout from '@/layouts/shop/ShopLayout';

type ContactProps = {
    inquirySent?: boolean;
    contactEmail?: string;
};

const INQUIRY_TYPE_OPTIONS = [
    {
        value: 'green_bean_export',
        label: 'Green Bean Distribution & Export',
    },
    {
        value: 'wholesale_cafe',
        label: 'Café & Hospitality Wholesale',
    },
    {
        value: 'corporate_gifting',
        label: 'Corporate & Event Gifting',
    },
    {
        value: 'order_support',
        label: 'Order & Delivery Question',
    },
    {
        value: 'general',
        label: 'General Inquiry',
    },
] as const;

const TRADE_INQUIRY_TYPES = new Set([
    'green_bean_export',
    'wholesale_cafe',
    'corporate_gifting',
]);

export default function Contact() {
    const { inquirySent = false, contactEmail = 'info@nganzicoffee.com' } =
        usePage<ContactProps>().props;
    const [submitted, setSubmitted] = useState(inquirySent);

    const form = useForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        inquiry_type: 'general',
        location: '',
        quantity: '',
        message: '',
        website: '',
    });

    const formError = (form.errors as Record<string, string | undefined>).form;
    const showTradeFields = TRADE_INQUIRY_TYPES.has(form.data.inquiry_type);

    useEffect(() => {
        if (window.location.hash === '#wholesale') {
            form.setData('inquiry_type', 'green_bean_export');
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (inquirySent) {
            setSubmitted(true);
        }
    }, [inquirySent]);

    return (
        <ShopLayout bodyClassName="contact-page-body">
            <Head>
                <title>Contact Us & Wholesale Inquiries | Nganzi Coffee</title>
                <meta
                    name="description"
                    content="Get in touch with Nganzi Coffee for orders, cafe partnerships, corporate gifting, or wholesale export inquiries in Kampala, Uganda."
                />
                <meta
                    name="keywords"
                    content="contact nganzi coffee, uganda coffee suppliers, buy wholesale coffee uganda, coffee cafe orders kampala"
                />
                <link rel="canonical" href="/contact" />
                <meta property="og:type" content="website" />
                <meta
                    property="og:title"
                    content="Contact Us & Wholesale Inquiries | Nganzi Coffee"
                />
                <meta
                    property="og:description"
                    content="Reach out to the Nganzi Coffee team for orders, collaborations, and export inquiries."
                />
                <meta
                    property="og:image"
                    content="/assets/images/coffee-bag.webp"
                />
            </Head>

            <div className="contact-page-main">
                <section className="contact-hero contact-social-layout">
                    <div className="contact-intro">
                        <h1>
                            Contact <span className="script-accent">us.</span>
                        </h1>
                        <p className="contact-lead">
                            We’re here to help with your coffee questions,
                            tasting enquiries, and custom orders.
                        </p>

                        <ul
                            className="contact-points"
                            aria-label="Contact details"
                        >
                            <li>
                                <span
                                    className="contact-icon"
                                    aria-hidden="true"
                                >
                                    ✉
                                </span>
                                <a href="mailto:info@nganzicoffee.com">
                                    info@nganzicoffee.com
                                </a>
                            </li>
                            <li>
                                <span
                                    className="contact-icon"
                                    aria-hidden="true"
                                >
                                    ☎
                                </span>
                                <a href="tel:+256772479456">+256 772 479456</a>
                            </li>
                        </ul>

                        <div className="contact-social-panel">
                            <h2>Our Socials</h2>
                            <div className="social-link-list">
                                <a
                                    href="https://www.linkedin.com/company/nganzicoffee/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    LinkedIn
                                    <svg
                                        className="social-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </a>
                                <a
                                    href="https://x.com/nganzicoffee"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    X (Formerly Twitter)
                                    <svg
                                        className="social-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </a>
                                <a
                                    href="https://www.instagram.com/nganzicoffee/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Instagram
                                    <svg
                                        className="social-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </a>
                                <a
                                    href="https://www.tiktok.com/@nganzicoffee"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    TikTok
                                    <svg
                                        className="social-arrow"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <path d="M7 17 17 7M7 7h10v10" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="contact-visual-panel">
                        <img
                            src="/assets/images/contact-nganzi-coffee.webp"
                            alt="Holding a pouch of Nganzi Coffee among coffee trees on the farm"
                            loading="lazy"
                        />
                    </div>
                </section>
            </div>

            <section
                className="contact-wholesale"
                id="wholesale"
                aria-labelledby="wholesale-heading"
            >
                <div className="contact-wholesale-inner container">
                    <div className="contact-wholesale-copy">
                        <h2 id="wholesale-heading">
                            Wholesale, Hospitality &amp;{' '}
                            <span className="script-accent">Export.</span>
                        </h2>
                        <p>
                            Partner with Nganzi Coffee for consistent
                            single-origin Ugandan coffee—roasted fresh in
                            Kampala or supplied as export-grade raw Arabica and
                            Robusta green beans sourced across Uganda and the
                            Democratic Republic of Congo.
                        </p>
                        <div className="contact-wholesale-actions">
                            <a
                                href="#inquiry"
                                onClick={() =>
                                    form.setData(
                                        'inquiry_type',
                                        'green_bean_export',
                                    )
                                }
                                className="button button-dark"
                            >
                                Send Trade Inquiry
                                <svg
                                    className="arrow-icon"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path d="M7 17 17 7M7 7h10v10" />
                                </svg>
                            </a>
                            <a href="tel:+256772479456" className="text-link">
                                Call +256 772 479456
                                <svg
                                    className="arrow-icon arrow-right"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    aria-hidden="true"
                                >
                                    <path d="M4 12h15m-6-6 6 6-6 6" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <dl className="contact-wholesale-pillars">
                        <div>
                            <dt>Cafés &amp; Hospitality</dt>
                            <dd>
                                Reliable small-batch Light, Medium, and Dark
                                roast supply tailored to your menu and brew
                                equipment.
                            </dd>
                        </div>
                        <div>
                            <dt>Corporate &amp; Event Gifting</dt>
                            <dd>
                                Curated Ugandan coffee gift sets and discovery
                                packs for teams, conferences, and client
                                appreciation.
                            </dd>
                        </div>
                        <div>
                            <dt>Raw Green Bean Export &amp; Distribution</dt>
                            <dd>
                                Traceable Arabica and Robusta green beans with
                                quality assurance, aggregation, and export and
                                distribution logistics support.
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section
                className="contact-inquiry-section section-padding"
                id="inquiry"
                aria-labelledby="inquiry-heading"
            >
                <div className="contact-inquiry-inner container">
                    <div className="contact-inquiry-copy">
                        <h2 id="inquiry-heading">
                            Send us an{' '}
                            <span className="script-accent">inquiry.</span>
                        </h2>
                        <p>
                            Questions about green bean distribution and export,
                            café wholesale, corporate gifting, or an existing
                            order? Fill out the form and your message goes
                            straight to{' '}
                            <a href={`mailto:${contactEmail}`}>
                                {contactEmail}
                            </a>
                            .
                        </p>
                        <dl className="contact-inquiry-meta">
                            <div>
                                <dt>Response hours</dt>
                                <dd>Monday – Friday, 9am – 5pm EAT</dd>
                            </div>
                            <div>
                                <dt>Direct email</dt>
                                <dd>
                                    <a href={`mailto:${contactEmail}`}>
                                        {contactEmail}
                                    </a>
                                </dd>
                            </div>
                            <div>
                                <dt>Phone / WhatsApp</dt>
                                <dd>
                                    <a href="tel:+256772479456">
                                        +256 772 479456
                                    </a>
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <form
                        onSubmit={(event) => {
                            event.preventDefault();
                            setSubmitted(false);
                            form.post('/contact', {
                                preserveScroll: true,
                                onSuccess: () => {
                                    setSubmitted(true);
                                    form.reset(
                                        'name',
                                        'email',
                                        'phone',
                                        'company',
                                        'location',
                                        'quantity',
                                        'message',
                                        'website',
                                    );
                                    toast.success(
                                        `Inquiry sent to ${contactEmail}`,
                                    );
                                },
                            });
                        }}
                        className="rounded-none border border-border bg-white p-6 shadow-[0_14px_36px_rgba(36,23,13,0.08)] sm:p-8"
                    >
                        {submitted && (
                            <div
                                className="contact-inquiry-success mb-6"
                                role="status"
                            >
                                Thank you — your message has been sent to{' '}
                                <strong>{contactEmail}</strong>. Our team will
                                get back to you shortly.
                            </div>
                        )}

                        {formError && (
                            <div
                                className="alert mb-6 rounded-none"
                                role="alert"
                            >
                                {formError}
                            </div>
                        )}

                        <div className="sr-only" aria-hidden="true">
                            <label htmlFor="contact-website">Website</label>
                            <input
                                id="contact-website"
                                name="website"
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                value={form.data.website}
                                onChange={(event) =>
                                    form.setData('website', event.target.value)
                                }
                            />
                        </div>

                        <div className="space-y-4">
                            <label
                                className="block space-y-1.5 text-sm font-medium text-brown"
                                htmlFor="contact-inquiry-type"
                            >
                                Topic *
                                <select
                                    id="contact-inquiry-type"
                                    required
                                    value={form.data.inquiry_type}
                                    onChange={(event) =>
                                        form.setData(
                                            'inquiry_type',
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(
                                        form.errors.inquiry_type,
                                    )}
                                    className="h-10 w-full rounded-none border border-border bg-white px-3 text-base focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                >
                                    {INQUIRY_TYPE_OPTIONS.map((option) => (
                                        <option
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                                <InputError
                                    message={form.errors.inquiry_type}
                                />
                            </label>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <label
                                    className="block space-y-1.5 text-sm font-medium text-brown"
                                    htmlFor="contact-name"
                                >
                                    Full name *
                                    <Input
                                        id="contact-name"
                                        autoComplete="name"
                                        required
                                        value={form.data.name}
                                        onChange={(event) =>
                                            form.setData(
                                                'name',
                                                event.target.value,
                                            )
                                        }
                                        aria-invalid={Boolean(form.errors.name)}
                                        className="rounded-none border-border text-base md:text-base"
                                    />
                                    <InputError message={form.errors.name} />
                                </label>

                                <label
                                    className="block space-y-1.5 text-sm font-medium text-brown"
                                    htmlFor="contact-email"
                                >
                                    Email address *
                                    <Input
                                        id="contact-email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        placeholder="you@example.com"
                                        value={form.data.email}
                                        onChange={(event) =>
                                            form.setData(
                                                'email',
                                                event.target.value,
                                            )
                                        }
                                        aria-invalid={Boolean(
                                            form.errors.email,
                                        )}
                                        className="rounded-none border-border text-base md:text-base"
                                    />
                                    <InputError message={form.errors.email} />
                                </label>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <label
                                    className="block space-y-1.5 text-sm font-medium text-brown"
                                    htmlFor="contact-phone"
                                >
                                    Phone / WhatsApp{' '}
                                    <span className="font-normal text-muted">
                                        (optional)
                                    </span>
                                    <Input
                                        id="contact-phone"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="+31 / +44 / +256..."
                                        value={form.data.phone}
                                        onChange={(event) =>
                                            form.setData(
                                                'phone',
                                                event.target.value,
                                            )
                                        }
                                        aria-invalid={Boolean(
                                            form.errors.phone,
                                        )}
                                        className="rounded-none border-border text-base md:text-base"
                                    />
                                    <InputError message={form.errors.phone} />
                                </label>

                                <label
                                    className="block space-y-1.5 text-sm font-medium text-brown"
                                    htmlFor="contact-company"
                                >
                                    Company / Organization{' '}
                                    <span className="font-normal text-muted">
                                        (optional)
                                    </span>
                                    <Input
                                        id="contact-company"
                                        autoComplete="organization"
                                        value={form.data.company}
                                        onChange={(event) =>
                                            form.setData(
                                                'company',
                                                event.target.value,
                                            )
                                        }
                                        aria-invalid={Boolean(
                                            form.errors.company,
                                        )}
                                        className="rounded-none border-border text-base md:text-base"
                                    />
                                    <InputError message={form.errors.company} />
                                </label>
                            </div>

                            {showTradeFields && (
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label
                                        className="block space-y-1.5 text-sm font-medium text-brown"
                                        htmlFor="contact-location"
                                    >
                                        Destination country / City{' '}
                                        <span className="font-normal text-muted">
                                            (optional)
                                        </span>
                                        <Input
                                            id="contact-location"
                                            placeholder="e.g. Amsterdam, Netherlands"
                                            value={form.data.location}
                                            onChange={(event) =>
                                                form.setData(
                                                    'location',
                                                    event.target.value,
                                                )
                                            }
                                            aria-invalid={Boolean(
                                                form.errors.location,
                                            )}
                                            className="rounded-none border-border text-base md:text-base"
                                        />
                                        <InputError
                                            message={form.errors.location}
                                        />
                                    </label>

                                    <label
                                        className="block space-y-1.5 text-sm font-medium text-brown"
                                        htmlFor="contact-quantity"
                                    >
                                        Estimated volume / quantity{' '}
                                        <span className="font-normal text-muted">
                                            (optional)
                                        </span>
                                        <Input
                                            id="contact-quantity"
                                            placeholder="e.g. 100 kg, 1 container, 50 boxes"
                                            value={form.data.quantity}
                                            onChange={(event) =>
                                                form.setData(
                                                    'quantity',
                                                    event.target.value,
                                                )
                                            }
                                            aria-invalid={Boolean(
                                                form.errors.quantity,
                                            )}
                                            className="rounded-none border-border text-base md:text-base"
                                        />
                                        <InputError
                                            message={form.errors.quantity}
                                        />
                                    </label>
                                </div>
                            )}

                            <label
                                className="block space-y-1.5 text-sm font-medium text-brown"
                                htmlFor="contact-message"
                            >
                                Message *
                                <textarea
                                    id="contact-message"
                                    rows={5}
                                    required
                                    minLength={10}
                                    placeholder="Tell us about what you need (bean variety, roast profile, destination, timeline, or question)..."
                                    value={form.data.message}
                                    onChange={(event) =>
                                        form.setData(
                                            'message',
                                            event.target.value,
                                        )
                                    }
                                    aria-invalid={Boolean(form.errors.message)}
                                    className="w-full rounded-none border border-border bg-white px-3 py-2 text-base focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                                />
                                <InputError message={form.errors.message} />
                            </label>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="button button-dark disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {form.processing
                                        ? 'Sending...'
                                        : 'Send Inquiry'}
                                    {!form.processing && (
                                        <svg
                                            className="arrow-icon"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            aria-hidden="true"
                                        >
                                            <path d="M7 17 17 7M7 7h10v10" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </section>

            <section
                className="location-section"
                aria-label="Location and hours"
            >
                <div
                    className="map-card"
                    aria-label="Map showing Nganzi Coffee location"
                >
                    <div className="map-badge">Open in Maps</div>
                    <iframe
                        title="Kabanyoro Agricultural Research Institute location"
                        src="https://www.google.com/maps?q=Kabanyoro%20Agricultural%20Research%20Institute%20Gayaza%20Zirobwe%20Road&z=13&output=embed"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>

                <div className="location-copy">
                    <h2>
                        Our <span className="script-accent">location.</span>
                    </h2>
                    <h3>Connecting Near and Far</h3>
                    <ul className="location-details">
                        <li>
                            <span className="detail-label">Address</span>
                            <span>
                                Kabanyoro Agricultural Research Institute,
                                Gayaza - Zirobwe Road, Uganda
                            </span>
                        </li>
                        <li>
                            <span className="detail-label">Email</span>
                            <a href="mailto:info@nganzicoffee.com">
                                info@nganzicoffee.com
                            </a>
                        </li>
                        <li>
                            <span className="detail-label">Hours</span>
                            <span>Open: Monday – Friday (9am – 5pm)</span>
                        </li>
                    </ul>
                </div>
            </section>
        </ShopLayout>
    );
}
