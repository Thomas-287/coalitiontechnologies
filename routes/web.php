<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
 
    Route::resource('tasks', TaskController::class);
    Route::post('tasks/reorder', [TaskController::class, 'reorder'])->name('tasks.reorder');

    Route::resource('projects', ProjectController::class);

});

require __DIR__.'/settings.php';
