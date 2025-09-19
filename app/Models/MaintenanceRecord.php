<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MaintenanceRecord extends Model
{
    use HasFactory;
    
    protected $table = 'maintenance_records';
    
    protected $fillable = [
        'equipment_id',
        'maintenance_date',
        'maintenance_type',
        'description',
        'actions_taken',
        'technician_name',
        'status',
        'next_maintenance_date',
        'cost',
        'user_id',
    ];
    
    /**
     * The attributes that should be cast.
     *
     * @var array
     */
    protected $casts = [
        'maintenance_date' => 'date',
        'next_maintenance_date' => 'date',
        'cost' => 'decimal:2',
    ];
    
    /**
     * Get the equipment that owns this maintenance record.
     */
    public function equipment()
    {
        return $this->belongsTo(Equipment::class);
    }
    
    /**
     * Get the user who created this maintenance record.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
