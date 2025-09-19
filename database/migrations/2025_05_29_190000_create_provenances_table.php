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
        Schema::create('provenances', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // marché, bon de commande, convention, don, etc.
            $table->string('reference')->nullable(); // Numéro de référence du document de provenance
            $table->date('date')->nullable(); // Date du document de provenance
            $table->text('details')->nullable(); // Détails supplémentaires
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('provenances');
    }
};
