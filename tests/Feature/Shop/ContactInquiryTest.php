<?php

use App\Mail\ContactInquiryMail;
use Illuminate\Support\Facades\Mail;

test('contact page shares inquiry status and contact email', function () {
    config()->set('shop.contact_email', 'info@nganzicoffee.com');

    $this->get('/contact')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('shop/contact')
            ->where('inquirySent', false)
            ->where('contactEmail', 'info@nganzicoffee.com')
        );

    $this->withSession(['contact_inquiry_sent' => true])
        ->get('/contact')
        ->assertOk()
        ->assertInertia(fn ($page) => $page
            ->component('shop/contact')
            ->where('inquirySent', true)
            ->where('contactEmail', 'info@nganzicoffee.com')
        );
});

test('valid contact inquiry sends email to info@nganzicoffee.com with reply-to', function () {
    Mail::fake();
    config()->set('shop.contact_email', 'info@nganzicoffee.com');

    $response = $this->post('/contact', [
        'name' => 'Amina Kato',
        'email' => 'amina@roastery.example',
        'phone' => '+31 6 12345678',
        'company' => 'Kato Coffee Roasters',
        'inquiry_type' => 'green_bean_export',
        'location' => 'Amsterdam, Netherlands',
        'quantity' => '500 kg',
        'message' => 'We would like pricing and harvest schedules for Arabica green beans.',
        'website' => '',
    ]);

    $response->assertRedirect(route('contact').'#inquiry');
    $response->assertSessionHas('contact_inquiry_sent', true);

    Mail::assertSent(ContactInquiryMail::class, function (ContactInquiryMail $mail): bool {
        $rendered = $mail->render();

        return $mail->hasTo('info@nganzicoffee.com')
            && $mail->hasReplyTo('amina@roastery.example', 'Amina Kato')
            && str_contains($rendered, 'Green Bean Distribution &amp; Export')
            && str_contains($rendered, 'Kato Coffee Roasters')
            && str_contains($rendered, 'Amsterdam, Netherlands')
            && str_contains($rendered, '500 kg')
            && str_contains($rendered, 'harvest schedules for Arabica green beans');
    });
});

test('contact inquiry respects configured contact email address', function () {
    Mail::fake();
    config()->set('shop.contact_email', 'custom@nganzicoffee.com');

    $this->post('/contact', [
        'name' => 'David Okello',
        'email' => 'david@example.com',
        'inquiry_type' => 'general',
        'message' => 'Hello, I have a question about Nganzi Coffee roasts.',
    ])->assertRedirect(route('contact').'#inquiry');

    Mail::assertSent(ContactInquiryMail::class, fn (ContactInquiryMail $mail): bool => $mail->hasTo('custom@nganzicoffee.com'));
});

test('contact inquiry validates required and invalid fields without sending email', function () {
    Mail::fake();

    $this->post('/contact', [
        'name' => '',
        'email' => 'not-an-email',
        'inquiry_type' => 'invalid_type',
        'message' => 'short',
    ])->assertSessionHasErrors(['name', 'email', 'inquiry_type', 'message']);

    Mail::assertNothingSent();
});

test('contact inquiry honeypot silently succeeds without sending email', function () {
    Mail::fake();

    $this->post('/contact', [
        'name' => 'Spam Bot',
        'email' => 'bot@spam.example',
        'inquiry_type' => 'general',
        'message' => 'Buy cheap backlinks right now please!',
        'website' => 'https://spam.example',
    ])
        ->assertRedirect(route('contact').'#inquiry')
        ->assertSessionHas('contact_inquiry_sent', true);

    Mail::assertNothingSent();
});

test('contact inquiry endpoint is rate limited', function () {
    Mail::fake();

    $payload = [
        'name' => 'Rate Test',
        'email' => 'rate@example.com',
        'inquiry_type' => 'general',
        'message' => 'Testing the rate limit on the contact inquiry form.',
    ];

    for ($i = 0; $i < 5; $i++) {
        $this->post('/contact', $payload)->assertRedirect(route('contact').'#inquiry');
    }

    $this->post('/contact', $payload)->assertTooManyRequests();
});
