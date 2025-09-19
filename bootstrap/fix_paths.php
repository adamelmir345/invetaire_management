<?php

/**
 * Fix for hardcoded storage paths in the application
 */

// Define the correct storage path for this environment
$correctStoragePath = __DIR__ . '/../storage';

// Create the directory if it doesn't exist
if (!is_dir($correctStoragePath)) {
    mkdir($correctStoragePath, 0777, true);
}

// Create logs directory if it doesn't exist
if (!is_dir($correctStoragePath . '/logs')) {
    mkdir($correctStoragePath . '/logs', 0777, true);
}

// Create an empty log file if it doesn't exist
$logFile = $correctStoragePath . '/logs/laravel.log';
if (!file_exists($logFile)) {
    touch($logFile);
    chmod($logFile, 0777);
}

// Override Laravel's storage_path function
if (!function_exists('storage_path')) {
    function storage_path($path = '') {
        return __DIR__ . '/../storage' . ($path ? '/' . $path : '');
    }
} 