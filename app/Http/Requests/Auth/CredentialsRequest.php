<?php

namespace App\Http\Requests\Auth;

use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;

class CredentialsRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->hasSession();
    }

    protected function prepareForValidation(): void
    {
        if (is_string($this->email)) {
            $this->merge(['email' => Str::lower($this->email)]);
        }
    }

    public function rules(): array
    {
        return [
            'email' => ['bail', 'required', 'string', 'max:255', 'email'],
            'password' => [
                'bail',
                'required',
                'string',
                function (string $attribute, string $value, Closure $fail): void {
                    // bcrypt throws a ValueError when hashing passwords with null bytes
                    if (str_contains($value, "\0")) {
                        $fail('The password must not contain null bytes.');
                    }

                    // bcrypt silently ignores bytes beyond the first 72
                    if (config('hashing.driver') === 'bcrypt' && strlen($value) > 72) {
                        $fail('The password must not exceed 72 bytes.');
                    }
                },
            ],
        ];
    }
}
