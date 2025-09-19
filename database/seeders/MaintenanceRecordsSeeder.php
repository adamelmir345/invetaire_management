<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\MaintenanceRecord;
use App\Models\Equipment;
use Illuminate\Support\Facades\DB;

class MaintenanceRecordsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Get equipment IDs
        $dellLaptop = Equipment::where('designation', 'Ordinateur Portable Dell')->first();
        $hpPrinter = Equipment::where('designation', 'Imprimante HP')->first();
        $ibmServer = Equipment::where('designation', 'Serveur IBM')->first();
        $ciscoSwitch = Equipment::where('designation', 'Switch Cisco')->first();
        
        if ($dellLaptop) {
            MaintenanceRecord::create([
                'equipment_id' => $dellLaptop->id,
                'maintenance_date' => '2024-04-15',
                'maintenance_type' => 'preventive',
                'description' => 'Maintenance préventive de l\'ordinateur portable',
                'technician_name' => 'Jean Dupont',
                'status' => 'completed',
                'actions_taken' => 'Nettoyage, mise à jour du BIOS, remplacement de la pâte thermique',
            ]);
        }
        
        if ($hpPrinter) {
            MaintenanceRecord::create([
                'equipment_id' => $hpPrinter->id,
                'maintenance_date' => '2024-04-14',
                'maintenance_type' => 'corrective',
                'description' => 'Réparation de l\'imprimante suite à un bourrage papier',
                'technician_name' => 'Marie Martin',
                'status' => 'En maintenance',
                'actions_taken' => 'Ouverture du mécanisme, retrait du papier coincé, nettoyage des rouleaux',
            ]);
        }
        
        if ($ibmServer) {
            MaintenanceRecord::create([
                'equipment_id' => $ibmServer->id,
                'maintenance_date' => '2024-04-13',
                'maintenance_type' => 'upgrade',
                'description' => 'Mise à niveau de la mémoire RAM du serveur',
                'technician_name' => 'Thomas Bernard',
                'status' => 'completed',
                'actions_taken' => 'Installation de 32GB RAM supplémentaires, test de performance',
            ]);
        }
        
        if ($ciscoSwitch) {
            MaintenanceRecord::create([
                'equipment_id' => $ciscoSwitch->id,
                'maintenance_date' => '2024-04-12',
                'maintenance_type' => 'preventive',
                'description' => 'Mise à jour du firmware du switch',
                'technician_name' => 'Sophie Petit',
                'status' => 'scheduled',
                'actions_taken' => '',
                'next_maintenance_date' => '2024-06-12',
            ]);
        }
    }
}
