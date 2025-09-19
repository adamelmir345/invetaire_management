<?php

namespace App\Http\Controllers;

use App\Models\Provenance;
use Illuminate\Http\Request;

class ProvenanceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Provenance::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'reference' => 'nullable|string|max:255',
            'date' => 'nullable|date',
            'details' => 'nullable|string',
        ]);

        $provenance = Provenance::create($request->all());

        return response()->json($provenance, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Provenance $provenance)
    {
        return response()->json($provenance);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Provenance $provenance)
    {
        $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'reference' => 'nullable|string|max:255',
            'date' => 'nullable|date',
            'details' => 'nullable|string',
        ]);

        $provenance->update($request->all());

        return response()->json($provenance);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Provenance $provenance)
    {
        $provenance->delete();

        return response()->json(null, 204);
    }
}
