<?php

use App\Models\Product;

test('homepage renders SEO metadata from the configured defaults', function () {
    $response = $this->get(route('home'))->assertOk();

    $response
        ->assertSee('Nganzi Coffee — Single-Origin Ugandan Coffee &amp; Artisanal Roasts', false)
        ->assertSee('name="description"', false)
        ->assertSee('rel="canonical"', false)
        ->assertSee('name="robots"', false)
        ->assertDontSee('noindex', false);

    expect($response->getContent())->toContain('"@context": "https://schema.org"');
});

test('product pages use product SEO fields in the initial response', function () {
    $product = Product::factory()->published()->create([
        'seo_title' => 'Ugandan Arabica Reserve',
        'seo_description' => 'A bright, floral Arabica coffee from Western Uganda.',
    ]);

    $response = $this->get(route('shop.product', $product->slug))->assertOk();

    $response
        ->assertSee('Ugandan Arabica Reserve', false)
        ->assertSee('A bright, floral Arabica coffee from Western Uganda.', false)
        ->assertSee('/shop/'.$product->slug, false);
});

test('private shop pages are marked noindex', function () {
    $this->get(route('cart.show'))
        ->assertOk()
        ->assertSee('noindex, nofollow', false);
});

test('sitemap is valid XML and includes only public pages and published products', function () {
    $publishedProduct = Product::factory()->published()->create();
    $draftProduct = Product::factory()->create();

    $response = $this->get(route('sitemap'))
        ->assertOk()
        ->assertHeader('Content-Type', 'application/xml; charset=utf-8');

    $xml = simplexml_load_string($response->getContent());

    expect($xml)->toBeInstanceOf(SimpleXMLElement::class);

    $locations = [];

    foreach ($xml->url as $url) {
        $locations[] = (string) $url->loc;
    }

    expect($locations)
        ->toContain(config('app.url').'/')
        ->toContain(config('app.url').'/shop/'.$publishedProduct->slug)
        ->not->toContain(config('app.url').'/shop/'.$draftProduct->slug);
});

test('robots file points crawlers to the sitemap and excludes private routes', function () {
    $robots = file_get_contents(public_path('robots.txt'));

    expect($robots)
        ->toContain('Sitemap: https://nganzicoffee.com/sitemap.xml')
        ->toContain('Disallow: /staff-invitations/')
        ->toContain('Disallow: /track-orders');
});

test('Google verification file matches the supplied verification token', function () {
    $verification = file_get_contents(public_path('google4976d811065acb15.html'));

    expect(trim($verification))->toBe('google-site-verification: google4976d811065acb15.html');
});
