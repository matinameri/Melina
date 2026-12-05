<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    $scriptFilename = str_replace('\\', '/', (string) request()->server('SCRIPT_FILENAME'));
    $servedFromPublic = str_ends_with($scriptFilename, '/public/index.php');
    $assetBase = rtrim(request()->getBasePath(), '/');

    if (! $servedFromPublic) {
        $assetBase .= '/public';
    }

    return view('home', ['assetBase' => $assetBase]);
});
