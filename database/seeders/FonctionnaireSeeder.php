<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Fonctionnaire;

class FonctionnaireSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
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

        foreach ($fonctionnaires as $fonctionnaire) {
            Fonctionnaire::create($fonctionnaire);
        }
    }
}
