<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return ['Laravel' => app()->version()];
});

Route::get('/csrf-cookie', function() {
    return response()->json(['csrf_token' => csrf_token()]);
});

require __DIR__.'/auth.php';
