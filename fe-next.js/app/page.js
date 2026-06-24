"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function Home() {
  const [mahasiswa, setMahasiswa] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/mahasiswas")
      .then((res) => res.json())
      .then((data) => setMahasiswa(data));
  }, []);

  const handleDelete = async (id) => {
    if (confirm("Yakin ingin menghapus data ini?")) {
      const res = await fetch(`http://localhost:8000/api/mahasiswas/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.status) {
        setMahasiswa(mahasiswa.filter((m) => m.id !== id));
      }
    }
  };

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Daftar Mahasiswa</h1>
      <div className="flex justify-end mb-4"> 
        <Button className="bg-amber-300 mb-4 text-white-600">
          <Plus />
          <Link href="/tambah" className="ml-2">Tambah Mahasiswa</Link>
        </Button>
      </div>
      <ul className="space-y-2">
        {mahasiswa.map((mhs) => (
          <li key={mhs.id} className="p-3 border rounded-md flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
              <p><b>Nama:</b> {mhs.nama}</p>
              <p><b>Email:</b> {mhs.email}</p>
              <p><b>Jurusan:</b> {mhs.jurusan}</p>
              <p><b>Umur:</b> {mhs.umur}</p>
            </div>
            <div className="flex gap-2 mt-2 md:mt-0">
              <Link href={`/edit?id=${mhs.id}`}>
                <Button variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">Edit</Button>
              </Link>
              <Button variant="outline" className="text-red-600 border-red-600 hover:bg-red-50" onClick={() => handleDelete(mhs.id)}>
                Delete
              </Button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
