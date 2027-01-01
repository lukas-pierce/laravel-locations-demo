<?php

use App\Http\Controllers\LocationsController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::group(['prefix' => 'locations'], function () {
    Route::get('/', [LocationsController::class, 'getLocations'])->name('locations.list');
    Route::get('/map/children', [LocationsController::class, 'getLocationsMapChildren'])->name('locations.map.children');
    Route::get('/map/{location}', [LocationsController::class, 'getLocationMapNode'])->whereNumber('location')->name('locations.map.node');
});
