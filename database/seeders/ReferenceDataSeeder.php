<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Provenance;
use App\Models\Fonctionnaire;
use App\Models\Service;

class ReferenceDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     * Cette méthode ajoute uniquement les données de référence manquantes
     * sans supprimer les données existantes.
     */
    public function run(): void
    {
        $this->seedProvenances();
        $this->seedFonctionnaires();
        $this->seedServices();
    }

    private function seedProvenances()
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

        foreach ($provenances as $provData) {
            // Vérifier si la provenance existe déjà (par nom)
            $exists = Provenance::where('name', $provData['name'])->exists();
            if (!$exists) {
                Provenance::create($provData);
            }
        }
    }

    private function seedFonctionnaires()
    {
        $fonctionnaires = [
            [
                'nom' => 'El Alaoui',
                'prenom' => 'Mohammed',
                'matricule' => 'F10025',
                'email' => 'mohammed.elalaoui@admin.gov.ma',
                'telephone' => '0661234567',
                'poste' => 'Responsable informatique'
            ],
            [
                'nom' => 'Benali',
                'prenom' => 'Fatima',
                'matricule' => 'F10026',
                'email' => 'fatima.benali@admin.gov.ma',
                'telephone' => '0662345678',
                'poste' => 'Gestionnaire de parc informatique'
            ],
            [
                'nom' => 'Moussa',
                'prenom' => 'Karim',
                'matricule' => 'F10027',
                'email' => 'karim.moussa@admin.gov.ma',
                'telephone' => '0663456789',
                'poste' => 'Technicien support'
            ],
            [
                'nom' => 'Lahlou',
                'prenom' => 'Samira',
                'matricule' => 'F10028',
                'email' => 'samira.lahlou@admin.gov.ma',
                'telephone' => '0664567890',
                'poste' => 'Administrateur système'
            ],
            [
                'nom' => 'Tahiri',
                'prenom' => 'Youssef',
                'matricule' => 'F10029',
                'email' => 'youssef.tahiri@admin.gov.ma',
                'telephone' => '0665678901',
                'poste' => 'Chargé de logistique'
            ],
            [
                'nom' => 'Ziani',
                'prenom' => 'Naima',
                'matricule' => 'F10030',
                'email' => 'naima.ziani@admin.gov.ma',
                'telephone' => '0666789012',
                'poste' => 'Responsable budget'
            ],
            [
                'nom' => 'Benjelloun',
                'prenom' => 'Rachid',
                'matricule' => 'F10031',
                'email' => 'rachid.benjelloun@admin.gov.ma',
                'telephone' => '0667890123',
                'poste' => 'Chef de service'
            ],
        ];

        foreach ($fonctionnaires as $foncData) {
            // Vérifier si le fonctionnaire existe déjà (par matricule)
            $exists = Fonctionnaire::where('matricule', $foncData['matricule'])->exists();
            if (!$exists) {
                Fonctionnaire::create($foncData);
            }
        }
    }

    private function seedServices()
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

        foreach ($services as $serviceData) {
            // Vérifier si le service existe déjà (par code)
            $exists = Service::where('code', $serviceData['code'])->exists();
            if (!$exists) {
                Service::create($serviceData);
            }
        }
    }
}
