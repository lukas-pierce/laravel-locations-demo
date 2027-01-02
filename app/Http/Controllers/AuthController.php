<?php

namespace App\Http\Controllers;

use App\Http\Requests\Auth\CredentialsRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    /**
     * Register and sign in a new user
     */
    public function register(RegisterRequest $request)
    {
        $user = User::create($request->validated());
        event(new Registered($user));
        Auth::login($user);

        return UserResource::make($user);
    }

    /**
     * Sign in with email and password
     */
    public function login(CredentialsRequest $request)
    {
        if (!Auth::attempt($request->validated())) {
            throw ValidationException::withMessages(['email' => __('auth.failed')]);
        }

        return UserResource::make(Auth::user());
    }

    /**
     * Sign out
     */
    public function logout(Request $request)
    {
        if ($request->hasSession() && Auth::check()) {
            Auth::logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();
        }

        return response()->noContent();
    }

    /**
     * Get current user
     */
    public function getCurrentUser(Request $request)
    {
        return UserResource::make($request->user());
    }
}
