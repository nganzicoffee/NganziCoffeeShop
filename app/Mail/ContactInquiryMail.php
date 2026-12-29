<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactInquiryMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $senderName,
        public string $senderEmail,
        public string $inquiryTypeLabel,
        public string $messageBody,
        public ?string $phone = null,
        public ?string $company = null,
        public ?string $location = null,
        public ?string $quantity = null,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "[Nganzi Coffee] {$this->inquiryTypeLabel} — {$this->senderName}",
            replyTo: [new Address($this->senderEmail, $this->senderName)],
        );
    }

    public function content(): Content
    {
        return new Content(
            markdown: 'mail.contact-inquiry',
            with: [
                'senderName' => $this->senderName,
                'senderEmail' => $this->senderEmail,
                'inquiryTypeLabel' => $this->inquiryTypeLabel,
                'messageBody' => $this->messageBody,
                'phone' => $this->phone,
                'company' => $this->company,
                'location' => $this->location,
                'quantity' => $this->quantity,
            ],
        );
    }
}
