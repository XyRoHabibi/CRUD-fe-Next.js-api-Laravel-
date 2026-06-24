"use client";

import { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";



export default function TambahMahasiswa() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    umur: "",
    jurusan: "",
    alamat: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:8000/api/mahasiswas", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log(data);

    if (data.status) {
      alert("Mahasiswa berhasil ditambahkan!");
    }
  };

  return (
    
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
        <Button className=" bg-amber-300 mb-4 mr-280 text-white-600">
            <ArrowLeft />
        <Link href="/" className="">
          Kembali ke Daftar Mahasiswa
        </Link> 
        </Button>
      <Card className="mb-24 w-full max-w-md">
        <CardHeader>
          <CardTitle>Tambah Mahasiswa</CardTitle>
          <CardDescription>Isi data mahasiswa di bawah ini</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="nama">Nama</Label>
              <Input id="nama" name="nama" placeholder="Nama" value={form.nama} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="mahasiswa@mail.com" value={form.email} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="umur">Umur</Label>
              <Input id="umur" name="umur" type="number" placeholder="Umur" value={form.umur} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="jurusan">Jurusan</Label>
              <Input id="jurusan" name="jurusan" placeholder="Jurusan" value={form.jurusan} onChange={handleChange} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="alamat">Alamat</Label>
              <Input id="alamat" name="alamat" placeholder="Alamat" value={form.alamat} onChange={handleChange} required />
            </div>
            <CardFooter className="flex flex-col gap-2 p-0 mt-4">
              <Button type="submit" className="w-full">Simpan</Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
