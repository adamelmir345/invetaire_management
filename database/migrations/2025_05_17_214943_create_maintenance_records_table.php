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
        Schema::create('maintenance_records', function (Blueprint $table) {
            $table->id();
            $table->foreignId('equipment_id')->constrained('equipments')->onDelete('cascade');
            $table->date('maintenance_date');
            $table->string('maintenance_type'); // preventive, corrective, etc.
            $table->text('description');
            $table->text('actions_taken')->nullable();
            $table->string('technician_name')->nullable();
            $table->string('status')->default('completed'); // scheduled, in-progress, completed, etc.
            $table->date('next_maintenance_date')->nullable();
            $table->decimal('cost', 10, 2)->nullable();
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('set null'); // user who recorded this
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('maintenance_records');
    }
};
