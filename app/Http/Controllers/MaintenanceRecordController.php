<?php

namespace App\Http\Controllers;

use App\Models\MaintenanceRecord;
use App\Models\Equipment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class MaintenanceRecordController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        try {
            $query = MaintenanceRecord::with(['equipment', 'user']);
            
            // Filter by equipment_id if provided
            if ($request->has('equipment_id')) {
                $query->where('equipment_id', $request->equipment_id);
            }
            
            // Filter by maintenance type if provided
            if ($request->has('maintenance_type')) {
                $query->where('maintenance_type', $request->maintenance_type);
            }
            
            // Filter by status if provided
            if ($request->has('status')) {
                $query->where('status', $request->status);
            }
            
            // Sort by date, most recent first by default
            $query->orderBy('maintenance_date', $request->get('sort_order', 'desc'));
            
            $records = $query->get();
            
            return response()->json($records);
        } catch (\Exception $e) {
            Log::error('Error fetching maintenance records', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json(['error' => 'Failed to load maintenance records.'], 500);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'equipment_id' => 'required|exists:equipments,id',
                'maintenance_date' => 'required|date',
                'maintenance_type' => 'required|string|max:255',
                'description' => 'required|string',
                'actions_taken' => 'nullable|string',
                'technician_name' => 'nullable|string|max:255',
                'status' => 'required|string|max:255',
                'next_maintenance_date' => 'nullable|date',
                'cost' => 'nullable|numeric',
            ]);
            
            // Add the current user's ID if authenticated
            if ($request->user()) {
                $validated['user_id'] = $request->user()->id;
            }
            
            $record = MaintenanceRecord::create($validated);
            
            // If the status is "En cours", update the equipment status to "En maintenance"
            if ($record->status === 'En cours') {
                $equipment = Equipment::find($record->equipment_id);
                $equipment->status = 'En maintenance';
                $equipment->save();
            } else if ($record->status === 'Terminée') {
                $equipment = Equipment::find($record->equipment_id);
                $equipment->status = 'En service';
                $equipment->save();
            }
            
            return response()->json($record, 201);
        } catch (\Exception $e) {
            Log::error('Error creating maintenance record', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return response()->json(['error' => 'Failed to create maintenance record.'], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try {
            $record = MaintenanceRecord::with(['equipment', 'user'])->findOrFail($id);
            return response()->json($record);
        } catch (\Exception $e) {
            Log::error('Error fetching maintenance record', [
                'id' => $id,
                'message' => $e->getMessage()
            ]);
            return response()->json(['error' => 'Maintenance record not found.'], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $record = MaintenanceRecord::findOrFail($id);
            
            $validated = $request->validate([
                'equipment_id' => 'sometimes|required|exists:equipments,id',
                'maintenance_date' => 'sometimes|required|date',
                'maintenance_type' => 'sometimes|required|string|max:255',
                'description' => 'sometimes|required|string',
                'actions_taken' => 'nullable|string',
                'technician_name' => 'nullable|string|max:255',
                'status' => 'sometimes|required|string|max:255',
                'next_maintenance_date' => 'nullable|date',
                'cost' => 'nullable|numeric',
            ]);
            
            $record->update($validated);
            
            // If the status is updated to "En cours", update the equipment status to "En maintenance"
            if ($request->has('status') && $request->status === 'En cours') {
                $equipment = Equipment::find($record->equipment_id);
                $equipment->status = 'En maintenance';
                $equipment->save();
            }
            
            // If the status is updated to "Terminée", update the equipment status back to "En service"
            if ($request->has('status') && $request->status === 'Terminée') {
                $equipment = Equipment::find($record->equipment_id);
                $equipment->status = 'En service';
                $equipment->save();
            }
            
            return response()->json($record);
        } catch (\Exception $e) {
            Log::error('Error updating maintenance record', [
                'id' => $id,
                'message' => $e->getMessage()
            ]);
            return response()->json(['error' => 'Failed to update maintenance record.'], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $record = MaintenanceRecord::findOrFail($id);
            $record->delete();
            
            return response()->json(null, 204);
        } catch (\Exception $e) {
            Log::error('Error deleting maintenance record', [
                'id' => $id,
                'message' => $e->getMessage()
            ]);
            return response()->json(['error' => 'Failed to delete maintenance record.'], 500);
        }
    }
    
    /**
     * Get maintenance records for a specific equipment
     */
    public function getByEquipment(string $equipmentId)
    {
        try {
            $equipment = Equipment::findOrFail($equipmentId);
            $records = $equipment->maintenanceRecords()
                ->with('user')
                ->orderBy('maintenance_date', 'desc')
                ->get();
                
            return response()->json($records);
        } catch (\Exception $e) {
            Log::error('Error fetching maintenance records for equipment', [
                'equipment_id' => $equipmentId,
                'message' => $e->getMessage()
            ]);
            return response()->json(['error' => 'Failed to load maintenance records.'], 500);
        }
    }
}
