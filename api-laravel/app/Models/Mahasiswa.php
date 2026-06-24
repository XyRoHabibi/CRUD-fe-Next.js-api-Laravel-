<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Mahasiswa extends Model
{
    
    protected $fillable = [
        'nama',
        'email',
        'umur',
        'jurusan',
        'alamat',
        'ijazah',
    ];

    protected $casts = [
        'umur' => 'integer',
    ];
}
