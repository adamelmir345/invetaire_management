<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Disable foreign key checks
        Schema::disableForeignKeyConstraints();
        
        // Nous ne vidons plus les tables pour préserver les données
        // Si vous avez besoin de réinitialiser les tables de référence uniquement (sans perdre les équipements):
        // DB::table('provenances')->whereNotIn('id', function($query) {
        //     $query->select('provenance_id')->from('equipments')->whereNotNull('provenance_id');
        // })->delete();
        // Même chose pour fonctionnaires et services
        
        // Re-enable foreign key checks
        Schema::enableForeignKeyConstraints();
        
        $this->call([
            AdminUserSeeder::class,
            ReferenceDataSeeder::class, // Ce seeder préserve les données existantes
            EquipmentSeeder::class,
            MaintenanceRecordsSeeder::class,
        ]);
    }
}