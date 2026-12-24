<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class ShopController extends Controller
{
    public function home(): Response
    {
        $baseQuery = fn () => Product::with([
            'variants' => fn ($q) => $q->where('active', true)->orderBy('price_minor'),
            'images',
            'category',
        ])
            ->published()
            ->where('slug', '!=', 'raw-coffee-beans')
            ->whereDoesntHave('category', fn ($q) => $q->where('slug', 'raw-beans'));

        $featured = $baseQuery()
            ->featured()
            ->latest()
            ->take(3)
            ->get();

        if ($featured->isEmpty()) {
            $featured = $baseQuery()
                ->latest()
                ->take(3)
                ->get();
        }

        $categories = Category::withCount(['products' => fn ($q) => $q->published()])
            ->orderBy('sort_order')
            ->get();

        return Inertia::render('welcome', [
            'featuredProducts' => $featured,
            'categories' => $categories,
        ]);
    }

    public function index(): Response
    {
        $categories = Category::withCount(['products' => fn ($q) => $q->published()])
            ->orderBy('sort_order')
            ->get();

        $requestedCategory = request('category');
        $activeCategory = is_string($requestedCategory)
            && $requestedCategory !== ''
            && Category::where('slug', $requestedCategory)->exists()
            ? $requestedCategory
            : null;

        $products = Product::with(['variants' => fn ($q) => $q->where('active', true)->orderBy('price_minor'), 'images', 'category'])
            ->published()
            ->when($activeCategory, fn ($q, $slug) => $q->whereHas('category', fn ($c) => $c->where('slug', $slug)))
            ->when(request('search'), fn ($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->latest()
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('shop/index', [
            'products' => $products,
            'categories' => $categories,
            'activeCategory' => $activeCategory,
            'filters' => [
                'search' => request('search'),
                'category' => $activeCategory,
            ],
        ]);
    }
}
