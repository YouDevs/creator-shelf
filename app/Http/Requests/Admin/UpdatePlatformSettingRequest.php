<?php

namespace App\Http\Requests\Admin;

use App\Models\PlatformSetting;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePlatformSettingRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return $this->user()?->can('update', PlatformSetting::instance()) ?? false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'commission_percentage' => [
                'required',
                'numeric',
                'decimal:0,2',
                'min:0',
                'max:100',
            ],
        ];
    }
}
