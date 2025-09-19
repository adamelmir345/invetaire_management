<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Equipment;
use Illuminate\Support\Facades\DB;

class EquipmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Add equipment from the screenshot
        Equipment::create([
            'designation' => 'Ordinateur Portable Dell',
            'type' => 'ordinateur',
            'brand' => 'Dell',
            'model' => 'XPS 15',
            'serial_number' => 'DL12345678',
            'status' => 'En service',
            'purchase_date' => '2023-10-15',
        ]);
        
        Equipment::create([
            'designation' => 'Imprimante HP',
            'type' => 'imprimante',
            'brand' => 'HP',
            'model' => 'LaserJet Pro',
            'serial_number' => 'HP98765432',
            'status' => 'En maintenance',
            'purchase_date' => '2023-11-20',
        ]);
        
        Equipment::create([
            'designation' => 'Serveur IBM',
            'type' => 'serveur',
            'brand' => 'IBM',
            'model' => 'Power Systems',
            'serial_number' => 'IBM78945612',
            'status' => 'En service',
            'purchase_date' => '2023-08-05',
        ]);
        
        Equipment::create([
            'designation' => 'Switch Cisco',
            'type' => 'réseau',
            'brand' => 'Cisco',
            'model' => 'Catalyst 3850',
            'serial_number' => 'CS36925814',
            'status' => 'En service',
            'purchase_date' => '2023-09-10',
        ]);
    }
}
