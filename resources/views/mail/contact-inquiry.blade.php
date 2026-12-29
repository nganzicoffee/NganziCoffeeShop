<x-mail::message>
# New Website Inquiry: {{ $inquiryTypeLabel }}

**Name:** {{ $senderName }}<br>
**Email:** {{ $senderEmail }}<br>
@if ($phone)
**Phone:** {{ $phone }}<br>
@endif
@if ($company)
**Company / Organization:** {{ $company }}<br>
@endif
@if ($location)
**Destination:** {{ $location }}<br>
@endif
@if ($quantity)
**Estimated Volume:** {{ $quantity }}<br>
@endif

<x-mail::panel>
{!! nl2br(e($messageBody)) !!}
</x-mail::panel>

Reply directly to this email to respond to {{ $senderName }} ({{ $senderEmail }}).
</x-mail::message>
