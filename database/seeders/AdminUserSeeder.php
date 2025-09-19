<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Utilisateur admin
        User::create([
            'name' => 'Admin',
            'email' => 'admin@inventaire.com',
            'password' => Hash::make('admin123'),
            'role' => 'admin',
        ]);

        // Utilisateur gestionnaire
        User::create([
            'name' => 'Gestionnaire',
            'email' => 'gestionnaire@inventaire.com',
            'password' => Hash::make('gestionnaire123'),
            'role' => 'gestionnaire',
        ]);

        // Utilisateur service métier
        User::create([
            'name' => 'Service Métier',
            'email' => 'service@inventaire.com',
            'password' => Hash::make('service123'),
            'role' => 'service_metier',
        ]);
    }
}
