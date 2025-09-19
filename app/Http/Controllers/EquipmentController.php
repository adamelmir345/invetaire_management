<?php

namespace App\Http\Controllers;

use App\Models\Equipment;
use Illuminate\Http\Request;

class EquipmentController extends Controller
{
    public function index()
    {
        return Equipment::with(['provenance', 'fonctionnaire', 'service'])->get();
    }

    public function store(Request $request)
    {
        $request->validate([
            'designation' => 'required|string|max:255',
            'type' => 'required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'serial_number' => 'nullable|string|max:255',
            'inventory_number' => 'nullable|string|max:255',
            'purchase_date' => 'nullable|date',
            'status' => 'required|string|max:255',
            'user_id' => 'nullable|exists:users,id',
            'provenance_id' => 'nullable|exists:provenances,id',
            'fonctionnaire_id' => 'nullable|exists:fonctionnaires,id',
            'service_id' => 'nullable|exists:services,id',
            'notes' => 'nullable|string',
        ]);

        $equipment = Equipment::create($request->all());

        return response()->json($equipment, 201);
    }

    public function show(Equipment $equipment)
    {
        return response()->json($equipment->load(['provenance', 'fonctionnaire', 'service']));
    }

    public function update(Request $request, Equipment $equipment)
    {
        $request->validate([
            'designation' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|string|max:255',
            'brand' => 'nullable|string|max:255',
            'model' => 'nullable|string|max:255',
            'serial_number' => 'nullable|string|max:255',
            'inventory_number' => 'nullable|string|max:255',
            'purchase_date' => 'nullable|date',
            'status' => 'sometimes|required|string|max:255',
            'user_id' => 'nullable|exists:users,id',
            'provenance_id' => 'nullable|exists:provenances,id',
            'fonctionnaire_id' => 'nullable|exists:fonctionnaires,id',
            'service_id' => 'nullable|exists:services,id',
            'notes' => 'nullable|string',
        ]);

        $equipment->update($request->all());

        return response()->json($equipment);
    }

    public function destroy(Equipment $equipment)
    {
        $equipment->delete();

        return response()->json(null, 204);
    }
} 