<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Staff / admin alert sent when a new order is placed.
 * Dispatched from SendOrderNotification so it shares retry, idempotency, and audit logging.
 */
class AdminNewOrderMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Order $order,
        public string $shortReference,
        public string $subtotalFormatted,
        public string $deliveryFeeFormatted,
        public string $taxFormatted,
        public string $totalFormatted,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "New order {$this->shortReference} — {$this->totalFormatted}",
        );
    }

    public function content(): Content
    {
        $address = $this->order->delivery_address ?? [];

        return new Content(
            markdown: 'mail.orders.admin-new-order',
            with: [
                'order' => $this->order,
                'shortReference' => $this->shortReference,
                'items' => $this->order->items,
                'subtotalFormatted' => $this->subtotalFormatted,
                'deliveryFeeFormatted' => $this->deliveryFeeFormatted,
                'taxFormatted' => $this->taxFormatted,
                'totalFormatted' => $this->totalFormatted,
                'addressLine' => (string) ($address['line1'] ?? ''),
                'deliveryArea' => (string) ($address['area'] ?? ''),
                'postalCode' => (string) ($address['postal_code'] ?? ''),
                'deliveryNotes' => (string) ($this->order->delivery_notes ?? $address['notes'] ?? ''),
                'adminOrderUrl' => route('admin.orders.show', $this->order),
            ],
        );
    }
}
