<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Mahasiswa;

class MahasiswaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Mahasiswa::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'nama' => 'required|string|max:255',
            'email' => 'required|email|unique:mahasiswas,email',
            'umur' => 'required|integer|min:1',
            'jurusan' => 'required|string|max:255',
            'alamat' => 'nullable|string|max:255',
            'ijazah' => 'nullable|file|mimes:pdf|max:2048',
        ]);

        if ($request->hasFile('ijazah')) {
            $data['ijazah'] = $request->file('ijazah')->store('ijazah', 'public');
        }
        $mahasiswa = Mahasiswa::create($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Mahasiswa created successfully',
            'data' => $mahasiswa,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $mahasiswa = Mahasiswa::find($id);
        if (!$mahasiswa) {
            return response()->json(['message' => 'Mahasiswa not found'], 404);
        }
        return response()->json($mahasiswa);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $mahasiswa = Mahasiswa::find($id);
        if (!$mahasiswa) {
            return response()->json(['message' => 'Mahasiswa not found'], 404);
        }

        $data = $request->validate([
            'nama' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|unique:mahasiswas,email,' . $id,
            'umur' => 'sometimes|required|integer|min:1',
            'jurusan' => 'sometimes|required|string|max:255',
            'alamat' => 'nullable|string|max:255',
            'ijazah' => 'nullable|file|mimes:pdf|max:2048',
        ]);

        if ($request->hasFile('ijazah')) {
            $data['ijazah'] = $request->file('ijazah')->store('ijazah', 'public');
        }

        $mahasiswa->update($data);

        return response()->json([
            'status' => 'success',
            'message' => 'Mahasiswa updated successfully',
            'data' => $mahasiswa,
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $mahasiswa = Mahasiswa::find($id);
        if (!$mahasiswa) {
            return response()->json(['message' => 'Mahasiswa not found'], 404);
        }

        $mahasiswa->delete();

        return response()->json([
            'message' => 'Mahasiswa deleted successfully',
        ]);
    }
}
