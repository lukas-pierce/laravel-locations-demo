<?php

namespace App\Http\Requests\Auth;

use Illuminate\Validation\Rules\Password;

class RegisterRequest extends CredentialsRequest
{
    public function rules(): array
    {
        $rules = parent::rules();
        $rules['name'] = ['required', 'string', 'max:255'];
        $rules['email'][] = 'unique:users,email';
        $rules['password'][] = Password::defaults();

        return $rules;
    }
}
