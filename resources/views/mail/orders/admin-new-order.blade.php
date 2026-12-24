<x-mail::message>
# New order received: {{ $shortReference }}

A new order has been placed on Nganzi Coffee.

**Customer:** {{ $order->customer_name }}<br>
@if ($order->customer_email)
**Email:** {{ $order->customer_email }}<br>
@endif
**Phone:** {{ $order->customer_phone }}<br>
**Destination:** {{ $addressLine }}@if ($deliveryArea), {{ $deliveryArea }}@endif @if ($postalCode) ({{ $postalCode }})@endif
@if ($deliveryNotes !== '')
<br>**Delivery notes:** {{ $deliveryNotes }}
@endif
@if ($order->customer_notes)
<br>**Customer notes:** {{ $order->customer_notes }}
@endif

<x-mail::table>
| Item | Qty |
|:-----|----:|
@foreach ($items as $item)
| {{ $item->product_name }} ({{ $item->variant_label }}@if ($item->grind), {{ $item->grind }}@endif) | {{ $item->quantity }} |
@endforeach
| Subtotal | {{ $subtotalFormatted }} |
@if ($order->delivery_fee_minor > 0)
| Delivery | {{ $deliveryFeeFormatted }} |
@endif
@if ($order->tax_minor > 0)
| Tax | {{ $taxFormatted }} |
@endif
| **Total** | **{{ $totalFormatted }}** |
</x-mail::table>

<x-mail::button :url="$adminOrderUrl" color="primary">
View order in admin
</x-mail::button>

Nganzi Coffee Admin Notifications
</x-mail::message>
