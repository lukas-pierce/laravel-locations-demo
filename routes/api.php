<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\LocationsController;
use Illuminate\Support\Facades\Route;

Route::controller(AuthController::class)->name('auth.')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::post('/register', 'register')->middleware('throttle:5,1,register')->name('register');
        Route::post('/login', 'login')->middleware('throttle:5,1,login')->name('login');
    });

    Route::post('/logout', 'logout')->name('logout');
    Route::get('/user', 'getCurrentUser')->middleware('auth')->name('user');
});

Route::group(['prefix' => 'locations'], function () {
    Route::get('/', [LocationsController::class, 'getLocations'])->name('locations.list');
    Route::get('/map/children', [LocationsController::class, 'getLocationsMapChildren'])->name('locations.map.children');
    Route::get('/map/{location}', [LocationsController::class, 'getLocationMapNode'])->whereNumber('location')->name('locations.map.node');
});
