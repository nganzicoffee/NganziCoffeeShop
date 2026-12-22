<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Nganzi brand fonts --}}
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600&display=swap" rel="stylesheet">

        <meta name="theme-color" content="#FFF8EE">

        {{-- Geo Location Tags --}}
        <meta name="geo.region" content="UG">
        <meta name="geo.placename" content="Kampala">
        <meta name="geo.position" content="0.3476;32.5825">
        <meta name="ICBM" content="0.3476, 32.5825">

        {{-- Organization & WebSite JSON-LD Schema --}}
        <script type="application/ld+json">
        {!! json_encode([
            '@@context' => 'https://schema.org',
            '@@graph' => [
                [
                    '@@type' => 'Organization',
                    '@@id' => url('/#organization'),
                    'name' => 'Nganzi Coffee',
                    'legalName' => 'Nganzi Quality Investments Ltd',
                    'url' => url('/'),
                    'logo' => [
                        '@@type' => 'ImageObject',
                        'url' => asset('assets/images/logo.svg'),
                    ],
                    'foundingDate' => '2020-12',
                    'address' => [
                        '@@type' => 'PostalAddress',
                        'addressLocality' => 'Kampala',
                        'addressCountry' => 'UG',
                    ],
                    'sameAs' => [
                        'https://x.com/nganzicoffee',
                        'https://www.instagram.com/nganzicoffee/',
                        'https://www.tiktok.com/@nganzicoffee',
                        'https://www.youtube.com/@nganzicoffee',
                        'https://www.linkedin.com/company/nganzicoffee/',
                    ],
                ],
                [
                    '@@type' => 'WebSite',
                    '@@id' => url('/#website'),
                    'url' => url('/'),
                    'name' => 'Nganzi Coffee',
                    'publisher' => [
                        '@@id' => url('/#organization'),
                    ],
                    'potentialAction' => [
                        '@@type' => 'SearchAction',
                        'target' => [
                            '@@type' => 'EntryPoint',
                            'urlTemplate' => url('/shop').'?search={search_term_string}',
                        ],
                        'query-input' => 'required name=search_term_string',
                    ],
                ],
            ],
        ], JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT) !!}
        </script>

        @php
            $ssrResponse = app(\Inertia\Ssr\SsrState::class)->dispatch();
            $seoProps = data_get($page, 'props.seo', []);
            $privateRoute = request()->routeIs(
                'admin.*',
                'cart.*',
                'checkout.*',
                'dashboard',
                'orders.*',
                'profile.*',
                'settings.*',
                'staff-invitations.*',
                'user-password.*',
                'verification.*',
            );
            $seoData = new \RalphJSmit\Laravel\SEO\Support\SEOData(
                title: $seoProps['title'] ?? (request()->routeIs('home') ? config('seo.title.homepage_title') : null),
                description: $seoProps['description'] ?? null,
                image: $seoProps['image'] ?? null,
                url: $seoProps['url'] ?? null,
                canonical_url: $seoProps['canonical_url'] ?? null,
                type: $seoProps['type'] ?? 'website',
                robots: $privateRoute ? 'noindex, nofollow' : ($seoProps['robots'] ?? null),
            );
        @endphp

        {{-- Favicon --}}
        <link rel="icon" href="/images/brand/favicon-large.png" type="image/png">
        <link rel="apple-touch-icon" href="/images/brand/favicon-large.png">

        {{-- Inline: set cream background and admin dark mode immediately to prevent flash --}}
        <style>html { background-color: #FFF8EE; } html.dark { background-color: #14110F; }</style>
        @if (request()->is('admin', 'admin/*', 'settings', 'settings/*', 'dashboard'))
            <script>
                (function () {
                    const appearance = localStorage.getItem('appearance') || '{{ $appearance ?? 'system' }}';
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    if (appearance === 'dark' || (appearance === 'system' && prefersDark)) {
                        document.documentElement.classList.add('dark');
                        document.documentElement.style.colorScheme = 'dark';
                    }
                })();
            </script>
        @endif

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            {!! seo($seoData) !!}
        </x-inertia::head>
        @if ($ssrResponse)
            {!! \RalphJSmit\Laravel\SEO\Tags\RobotsTag::initialize($seoData)->render() !!}
        @endif

        @if (config('shop.analytics.script_src') && config('shop.analytics.site_id') && ! request()->is('admin', 'admin/*', 'settings', 'settings/*'))
            <script
                defer
                data-domain="{{ config('shop.analytics.site_id') }}"
                src="{{ config('shop.analytics.script_src') }}"
            ></script>
        @endif
    </head>
    <body class="font-body antialiased">
        <x-inertia::app />
    </body>
</html>
