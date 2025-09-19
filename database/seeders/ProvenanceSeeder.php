<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Provenance;

class ProvenanceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $provenances = [
            [
                'name' => 'Marché public',
                'reference' => 'MP-2025',
                'date' => '2025-01-15',
                'details' => 'Acquisitions dans le cadre du marché public informatique'
            ],
            [
                'name' => 'Bon de commande',
                'reference' => 'BC-2025',
                'date' => '2025-02-10',
                'details' => 'Acquisitions par bon de commande'
            ],
            [
                'name' => 'Convention',
                'reference' => 'CONV-2025',
                'date' => '2025-03-05',
                'details' => 'Acquisitions dans le cadre d\'une convention de partenariat'
            ],
            [
                'name' => 'Don',
                'reference' => null,
                'date' => '2025-03-20',
                'details' => 'Équipements reçus en don'
            ],
            [
                'name' => 'Transfert',
                'reference' => 'TR-2025',
                'date' => '2025-04-01',
                'details' => 'Transfert depuis un autre service ou département'
            ],
            [
                'name' => 'Location',
                'reference' => 'LOC-2025',
                'date' => '2025-04-15',
                'details' => 'Équipements en location'
            ],
            [
                'name' => 'Autre',
                'reference' => null,
                'date' => null,
                'details' => 'Autre type de provenance'
            ],
        ];

        foreach ($provenances as $provenance) {
            Provenance::create($provenance);
        }
    }
}
