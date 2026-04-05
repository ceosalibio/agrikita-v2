<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

// SPA fallback: return the single-page app for any non-API route so
// client-side routes (e.g. /login, /dashboard/admin) work on refresh.
Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '.*');
