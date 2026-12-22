<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function show(string $slug): Response
    {
        $product = Product::with([
            'variants' => fn ($q) => $q->where('active', true)->orderBy('price_minor'),
            'images',
            'category',
        ])
            ->published()
            ->where('slug', $slug)
            ->firstOrFail();

        $related = Product::with(['variants' => fn ($q) => $q->where('active', true)->orderBy('price_minor'), 'images'])
            ->published()
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->take(4)
            ->get();

        $seoImagePath = $product->images->first()?->path;

        return Inertia::render('shop/product', [
            'product' => $product,
            'related' => $related,
            'seo' => [
                'title' => $product->seo_title ?: $product->name.' — Nganzi Coffee',
                'description' => Str::limit(strip_tags($product->seo_description ?: $product->description ?: 'Single-origin Ugandan coffee by Nganzi Coffee.'), 160),
                'image' => $seoImagePath ? asset('storage/'.$seoImagePath) : null,
                'url' => route('shop.product', $product->slug),
                'type' => 'product',
            ],
        ]);
    }
}
