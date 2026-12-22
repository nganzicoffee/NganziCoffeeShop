import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import ShopLayout from '@/layouts/shop/ShopLayout';

type FaqItem = {
    id: string;
    question: string;
    answer: string;
};

type FaqGroup = {
    category: string;
    items: FaqItem[];
};

const FAQ_GROUPS: FaqGroup[] = [
    {
        category: 'Ordering & Payments',
        items: [
            {
                id: 'guest-checkout',
                question: 'Do I need an account to place an order?',
                answer: 'No account is required. You can add coffee packs to your cart, enter your contact and delivery details at checkout, and receive an order reference straight away. You can also place quick orders via WhatsApp or phone.',
            },
            {
                id: 'currency-ugx-usd',
                question: 'Can I view prices in USD? What currency am I charged in?',
                answer: 'When an exchange rate is enabled in our store settings, you can switch between UGX and USD in the navigation menu to preview estimated USD prices. All orders and checkout totals are processed in Ugandan Shillings (UGX).',
            },
            {
                id: 'whatsapp-orders',
                question: 'Can I order directly on WhatsApp or by phone?',
                answer: 'Yes. Message us on WhatsApp or call +256 772 479456 for same-day chat ordering, roast recommendations, custom gift packs, or bulk quotes.',
            },
        ],
    },
    {
        category: 'Delivery & International Orders',
        items: [
            {
                id: 'local-delivery',
                question: 'Where do you deliver in Uganda?',
                answer: 'We coordinate deliveries across Kampala and other towns in Uganda. Share your delivery location at checkout or on WhatsApp and our team will confirm timelines and fees before dispatch.',
            },
            {
                id: 'international-shipping',
                question: 'Do you ship coffee outside Uganda?',
                answer: 'Yes. Submit an order online with your destination country and contact details, or email nganzicoffeeug@gmail.com. Our team will coordinate international shipping options and quote the courier cost directly with you.',
            },
            {
                id: 'order-issues',
                question: 'What if my order arrives damaged or incorrect?',
                answer: 'Please reach out as soon as possible via +256 772 479456 or nganzicoffeeug@gmail.com with your order reference. We will work quickly to make it right.',
            },
        ],
    },
    {
        category: 'Coffee, Roasts & Pack Sizes',
        items: [
            {
                id: 'roast-difference',
                question: 'Which roast should I choose?',
                answer: 'Light Roast is bright and floral (honey, red berry, jasmine) and shines in pour-over. Medium Roast balances caramel, orange zest, and cocoa for effortless daily brewing. Dark Roast brings bold dark chocolate and molasses depth for espresso, Moka pot, and milk drinks. Not sure? Try the Taste of Uganda Discovery Trio.',
            },
            {
                id: 'pack-sizes',
                question: 'What pack sizes are available?',
                answer: 'Roasted coffee is available in 100g, 250g, 500g, and 1kg packs depending on current stock. Raw green coffee beans are typically offered in 500g and 1kg packs, with bulk bags available on inquiry.',
            },
            {
                id: 'grind-options',
                question: 'Can I request whole bean or ground coffee?',
                answer: 'Yes. Leave your preferred grind (whole bean, espresso, pour-over, or French press) in the checkout notes or send us a quick WhatsApp message with your order reference.',
            },
        ],
    },
    {
        category: 'Wholesale, Gifting & Export',
        items: [
            {
                id: 'corporate-gifting',
                question: 'Do you offer corporate gift packs or event favours?',
                answer: 'We prepare curated Ugandan coffee gift packs and discovery trios for teams, hospitality partners, and special events. Reach out on WhatsApp or email nganzicoffeeug@gmail.com to plan quantities and timelines.',
            },
            {
                id: 'wholesale-export',
                question: 'Do you supply cafés and international green bean buyers?',
                answer: 'Yes. Nganzi Quality Investments Ltd supplies small-batch roasted coffee to cafés and hospitality teams and exports traceable Arabica and Robusta green beans sourced from Uganda and the Democratic Republic of Congo.',
            },
            {
                id: 'women-growers',
                question: 'How does Nganzi support women farmers and rural communities?',
                answer: 'We employ over 50 rural women and partner with contracted women outgrowers across Mubende and Kibaale districts, providing direct market access and hands-on training in cultivation and post-harvest handling.',
            },
        ],
    },
];

export default function Faq() {
    const [openId, setOpenId] = useState<string | null>('guest-checkout');

    const toggle = (id: string) => {
        setOpenId((current) => (current === id ? null : id));
    };

    return (
        <ShopLayout bodyClassName="faq-page-body">
            <Head>
                <title>Frequently Asked Questions | Nganzi Coffee</title>
                <meta
                    name="description"
                    content="Answers to common questions about ordering Nganzi Coffee online, UGX/USD pricing, Kampala and international delivery, roast profiles, grind requests, gifting, and wholesale exports."
                />
                <link rel="canonical" href="/faq" />
            </Head>

            <section className="faq-hero">
                <div className="container">
                    <h1
                    >
                        Frequently Asked{' '}
                        <span className="script-accent">Questions.</span>
                    </h1>
                    <p
                        className="faq-hero-lead"
                    >
                        Everything you need to know about ordering, delivery,
                        roast profiles, corporate gifting, and wholesale supply.
                    </p>
                </div>
            </section>

            <section className="section-padding bg-cream">
                <div className="container faq-container">
                    {FAQ_GROUPS.map((group) => (
                        <div key={group.category} className="faq-group">
                            <h2 className="faq-group-title">
                                {group.category}
                            </h2>
                            <div className="faq-list">
                                {group.items.map((item) => {
                                    const isOpen = openId === item.id;
                                    const panelId = `faq-panel-${item.id}`;
                                    const btnId = `faq-btn-${item.id}`;
                                    return (
                                        <div
                                            key={item.id}
                                            className={`faq-item${isOpen ? ' is-open' : ''}`}
                                        >
                                            <button
                                                id={btnId}
                                                type="button"
                                                className="faq-trigger"
                                                aria-expanded={isOpen}
                                                aria-controls={panelId}
                                                onClick={() => toggle(item.id)}
                                            >
                                                <span>{item.question}</span>
                                                <svg
                                                    className="faq-chevron"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="1.8"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M12 5v14M5 12h14" />
                                                </svg>
                                            </button>
                                            <div
                                                id={panelId}
                                                role="region"
                                                aria-labelledby={btnId}
                                                className="faq-panel"
                                                aria-hidden={!isOpen}
                                            >
                                                <div className="faq-panel-inner">
                                                    <p>{item.answer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}

                    <div className="faq-cta-card">
                        <div>
                            <h3>Still have a question?</h3>
                            <p>
                                Our team is happy to help with roast advice,
                                delivery questions, or wholesale quotes.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/shop" className="button button-dark">
                                Shop Coffee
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
                                href="/contact"
                                className="button button-light border border-border"
                            >
                                Contact Us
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
                    </div>
                </div>
            </section>
        </ShopLayout>
    );
}
