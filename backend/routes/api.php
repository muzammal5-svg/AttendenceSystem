<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserAuthController;

// Public routes
Route::post('/signup', [UserAuthController::class, 'signup']);
Route::post('/login', [UserAuthController::class, 'login']);

// Test route
Route::get('/ping', function () {
    return 'pong';
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [UserAuthController::class, 'user']);
    Route::post('/logout', [UserAuthController::class, 'logout']);
});
