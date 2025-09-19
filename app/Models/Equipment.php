<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Equipment extends Model
{
    use HasFactory;

    protected $table = 'equipments';

    protected $fillable = [
        'designation',
        'type',
        'brand',
        'model',
        'serial_number',
        'inventory_number',
        'purchase_date',
        'status',
        'user_id',
        'provenance_id',
        'fonctionnaire_id',
        'service_id',
        'notes',
    ];
    
    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'purchase_date' => 'date',
    ];

    /**
     * Get the user that owns the equipment.
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
    
    /**
     * Get the provenance of the equipment.
     */
    public function provenance(): BelongsTo
    {
        return $this->belongsTo(Provenance::class);
    }
    
    /**
     * Get the fonctionnaire associated with the equipment.
     */
    public function fonctionnaire(): BelongsTo
    {
        return $this->belongsTo(Fonctionnaire::class);
    }
    
    /**
     * Get the service associated with the equipment.
     */
    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }
    
    /**
     * Get the maintenance records for this equipment.
     */
    public function maintenanceRecords()
    {
        return $this->hasMany(MaintenanceRecord::class);
    }
} 