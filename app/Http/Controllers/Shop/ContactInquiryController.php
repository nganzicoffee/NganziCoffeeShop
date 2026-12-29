<?php

namespace App\Http\Controllers\Shop;

use App\Http\Controllers\Controller;
use App\Http\Requests\Shop\StoreContactInquiryRequest;
use App\Mail\ContactInquiryMail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Throwable;

class ContactInquiryController extends Controller
{
    public function store(StoreContactInquiryRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if (filled($data['website'] ?? null)) {
            return redirect()->to(route('contact').'#inquiry')
                ->with('contact_inquiry_sent', true);
        }

        if (app()->isProduction() && ! in_array(config('mail.default'), ['smtp', 'sendmail', 'ses', 'postmark', 'resend'], true)) {
            throw ValidationException::withMessages([
                'form' => 'The contact form is temporarily unavailable. Please email info@nganzicoffee.com directly.',
            ]);
        }

        $recipient = (string) (config('shop.contact_email') ?: 'info@nganzicoffee.com');
        $inquiryTypeLabel = StoreContactInquiryRequest::INQUIRY_TYPES[$data['inquiry_type']];

        $phone = trim((string) ($data['phone'] ?? ''));
        $company = trim((string) ($data['company'] ?? ''));
        $location = trim((string) ($data['location'] ?? ''));
        $quantity = trim((string) ($data['quantity'] ?? ''));

        try {
            Mail::to($recipient)->send(new ContactInquiryMail(
                senderName: trim($data['name']),
                senderEmail: trim($data['email']),
                inquiryTypeLabel: $inquiryTypeLabel,
                messageBody: trim($data['message']),
                phone: $phone !== '' ? $phone : null,
                company: $company !== '' ? $company : null,
                location: $location !== '' ? $location : null,
                quantity: $quantity !== '' ? $quantity : null,
            ));
        } catch (Throwable $e) {
            Log::error('Contact inquiry email failed', ['error' => $e->getMessage()]);

            throw ValidationException::withMessages([
                'form' => 'We could not send your message right now. Please try again or email info@nganzicoffee.com directly.',
            ]);
        }

        return redirect()->to(route('contact').'#inquiry')
            ->with('contact_inquiry_sent', true);
    }
}
