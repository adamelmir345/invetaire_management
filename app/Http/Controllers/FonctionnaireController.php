<?php

namespace App\Http\Controllers;

use App\Models\Fonctionnaire;
use Illuminate\Http\Request;

class FonctionnaireController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Fonctionnaire::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'matricule' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'telephone' => 'nullable|string|max:20',
            'poste' => 'nullable|string|max:255',
        ]);

        $fonctionnaire = Fonctionnaire::create($request->all());

        return response()->json($fonctionnaire, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Fonctionnaire $fonctionnaire)
    {
        return response()->json($fonctionnaire);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Fonctionnaire $fonctionnaire)
    {
        $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'prenom' => 'sometimes|required|string|max:255',
            'matricule' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
            'telephone' => 'nullable|string|max:20',
            'poste' => 'nullable|string|max:255',
        ]);

        $fonctionnaire->update($request->all());

        return response()->json($fonctionnaire);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Fonctionnaire $fonctionnaire)
    {
        $fonctionnaire->delete();

        return response()->json(null, 204);
    }
}
