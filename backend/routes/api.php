<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\FoodCategoryController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

Route::controller(AuthController::class)->group(function () {
    Route::post('/signup', 'signup');
    Route::post('/login', 'signin');
});

Route::controller(FoodCategoryController::class)->group(function () {
    Route::get('/food-categories', 'index');
});

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::controller(FoodCategoryController::class)->group(function () {
        Route::post('/food-category-create', 'create');
    });
});
