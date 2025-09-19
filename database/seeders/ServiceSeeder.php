<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Service;

class ServiceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $services = [
            [
                'nom' => 'Direction Générale',
                'code' => 'DG',
                'responsable' => 'Benjelloun Rachid',
                'description' => 'Direction générale de l\'administration'
            ],
            [
                'nom' => 'Direction des Systèmes d\'Information',
                'code' => 'DSI',
                'responsable' => 'El Alaoui Mohammed',
                'description' => 'Service en charge de l\'informatique et des systèmes d\'information'
            ],
            [
                'nom' => 'Service Financier',
                'code' => 'SF',
                'responsable' => 'Ziani Naima',
                'description' => 'Service en charge des finances et du budget'
            ],
            [
                'nom' => 'Service des Ressources Humaines',
                'code' => 'SRH',
                'responsable' => 'Benali Fatima',
                'description' => 'Service en charge de la gestion du personnel'
            ],
            [
                'nom' => 'Service Juridique',
                'code' => 'SJ',
                'responsable' => 'Lahlou Samira',
                'description' => 'Service en charge des affaires juridiques'
            ],
            [
                'nom' => 'Service Logistique',
                'code' => 'SL',
                'responsable' => 'Tahiri Youssef',
                'description' => 'Service en charge de la logistique et des moyens généraux'
            ],
            [
                'nom' => 'Service Communication',
                'code' => 'SC',
                'responsable' => 'Moussa Karim',
                'description' => 'Service en charge de la communication interne et externe'
            ],
        ];

        foreach ($services as $service) {
            Service::create($service);
        }
    }
}
