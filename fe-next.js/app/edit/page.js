"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useRouter, useSearchParams } from "next/navigation";

export default function EditMahasiswa() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [form, setForm] = useState({
    nama: "",
    email: "",
    umur: "",
    jurusan: "",
    alamat: ""
  });

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:8000/api/mahasiswas/${id}`)
        .then((res) => res.json())
        .then((data) => setForm(data));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:8000/api/mahasiswas/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (data.status) {
      alert("Data berhasil diupdate!");
      router.push("/");
    }
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white p-6 rounded shadow">
        <h1 className="text-xl font-bold mb-4">Edit Mahasiswa</h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-2">
            <Label htmlFor="nama">Nama</Label>
            <Input id="nama" name="nama" value={form.nama} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="umur">Umur</Label>
            <Input id="umur" name="umur" type="number" value={form.umur} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="jurusan">Jurusan</Label>
            <Input id="jurusan" name="jurusan" value={form.jurusan} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="alamat">Alamat</Label>
            <Input id="alamat" name="alamat" value={form.alamat} onChange={handleChange} required />
          </div>
          <Button type="submit" className="w-full">Update</Button>
        </form>
      </div>
    </main>
  );
}
