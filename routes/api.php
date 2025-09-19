<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\EquipmentController;
use App\Http\Controllers\MaintenanceRecordController;
use App\Http\Controllers\ProvenanceController;
use App\Http\Controllers\FonctionnaireController;
use App\Http\Controllers\ServiceController;
use Illuminate\Support\Facades\Route;

// Public routes - Désactiver temporairement CSRF pour le login
Route::post('/login', [AuthController::class, 'login'])->withoutMiddleware(['web']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // User routes - Admin only
    Route::middleware('role:admin')->group(function () {
        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'store']);
        Route::put('/users/{user}', [UserController::class, 'update']);
        Route::delete('/users/{user}', [UserController::class, 'destroy']);
    });
    
    // Equipment routes - Admin and Gestionnaire
    Route::middleware('role:admin,gestionnaire')->group(function () {
        Route::post('/equipments', [EquipmentController::class, 'store']);
        Route::put('/equipments/{equipment}', [EquipmentController::class, 'update']);
        Route::delete('/equipments/{equipment}', [EquipmentController::class, 'destroy']);
        
        // Maintenance records routes - Admin and Gestionnaire
        Route::post('/maintenance-records', [MaintenanceRecordController::class, 'store']);
        Route::put('/maintenance-records/{id}', [MaintenanceRecordController::class, 'update']);
        Route::delete('/maintenance-records/{id}', [MaintenanceRecordController::class, 'destroy']);
        
        // Provenance routes - Admin and Gestionnaire
        Route::apiResource('provenances', ProvenanceController::class);
        
        // Fonctionnaire routes - Admin and Gestionnaire
        Route::apiResource('fonctionnaires', FonctionnaireController::class);
        
        // Service routes - Admin and Gestionnaire
        Route::apiResource('services', ServiceController::class);
    });
    
    // Equipment routes - All authenticated users can view
    Route::get('/equipments', [EquipmentController::class, 'index']);
    Route::get('/equipments/{equipment}', [EquipmentController::class, 'show']);
    
    // Maintenance records routes - All authenticated users can view
    Route::get('/maintenance-records', [MaintenanceRecordController::class, 'index']);
    Route::get('/maintenance-records/{id}', [MaintenanceRecordController::class, 'show']);
    Route::get('/equipments/{equipmentId}/maintenance-records', [MaintenanceRecordController::class, 'getByEquipment']);
    
    // Reference data routes - All authenticated users can view
    Route::get('/provenances', [ProvenanceController::class, 'index']);
    Route::get('/fonctionnaires', [FonctionnaireController::class, 'index']);
    Route::get('/services', [ServiceController::class, 'index']);
});
