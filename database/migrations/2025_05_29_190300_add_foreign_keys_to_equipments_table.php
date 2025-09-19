<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('equipments', function (Blueprint $table) {
            // Ajout des clés étrangères pour lier les équipements aux nouvelles tables
            $table->foreignId('provenance_id')->nullable()->after('user_id')->constrained()->onDelete('set null');
            $table->foreignId('fonctionnaire_id')->nullable()->after('provenance_id')->constrained()->onDelete('set null');
            $table->foreignId('service_id')->nullable()->after('fonctionnaire_id')->constrained()->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('equipments', function (Blueprint $table) {
            $table->dropForeign(['provenance_id']);
            $table->dropForeign(['fonctionnaire_id']);
            $table->dropForeign(['service_id']);
            
            $table->dropColumn('provenance_id');
            $table->dropColumn('fonctionnaire_id');
            $table->dropColumn('service_id');
        });
    }
};
