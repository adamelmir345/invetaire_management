#!/bin/bash

# Effacer la base de données et la recréer
php artisan migrate:fresh

# Exécuter le seeder pour ajouter les utilisateurs de test
php artisan db:seed

echo "Base de données réinitialisée avec les utilisateurs de test suivants:"
echo "---------------------------------------------------------------------"
echo "Admin: admin@inventairepro.com / admin123 (Rôle: admin)"
echo "Gestionnaire: gestionnaire@inventairepro.com / gestion123 (Rôle: gestionnaire)"
echo "Service Métier: service@inventairepro.com / service123 (Rôle: service_metier)"
echo "---------------------------------------------------------------------" 