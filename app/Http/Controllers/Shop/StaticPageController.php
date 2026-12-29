<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StaticPageController extends Controller
{
    public function about(): Response
    {
        return Inertia::render('shop/about');
    }

    public function coffee(): Response
    {
        return Inertia::render('shop/coffee');
    }

    public function contact(Request $request): Response
    {
        return Inertia::render('shop/contact', [
            'inquirySent' => (bool) $request->session()->pull('contact_inquiry_sent', false),
            'contactEmail' => (string) (config('shop.contact_email') ?: 'info@nganzicoffee.com'),
        ]);
    }

    public function delivery(): Response
    {
        return Inertia::render('shop/delivery');
    }

    public function faq(): Response
    {
        return Inertia::render('shop/faq');
    }

    public function privacy(): Response
    {
        return Inertia::render('shop/privacy');
    }

    public function terms(): Response
    {
        return Inertia::render('shop/terms');
    }
}
