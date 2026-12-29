<?php

namespace App\Http\Requests\Shop;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContactInquiryRequest extends FormRequest
{
    public const array INQUIRY_TYPES = [
        'green_bean_export' => 'Green Bean Distribution & Export',
        'wholesale_cafe' => 'Café & Hospitality Wholesale',
        'corporate_gifting' => 'Corporate & Event Gifting',
        'order_support' => 'Order & Delivery Question',
        'general' => 'General Inquiry',
    ];

    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:255'],
            'phone' => ['nullable', 'string', 'max:40'],
            'company' => ['nullable', 'string', 'max:150'],
            'inquiry_type' => ['required', 'string', Rule::in(array_keys(self::INQUIRY_TYPES))],
            'location' => ['nullable', 'string', 'max:150'],
            'quantity' => ['nullable', 'string', 'max:120'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            'website' => ['nullable', 'string', 'max:255'],
        ];
    }
}
