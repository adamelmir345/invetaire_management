<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Service extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'nom',
        'code',
        'responsable',
        'description',
    ];

    /**
     * Get the equipments associated with this service.
     */
    public function equipments(): HasMany
    {
        return $this->hasMany(Equipment::class);
    }
}
