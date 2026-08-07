'use client';

import { useState } from 'react';

type Arsip = {
  id: number;
  nomorSurat: string;
  tanggal: string;
  jenis: string;
  divisi: string;
  keterangan: string;
  namaFile: string;
};

const getBulanRomawi = (bulan: number) => {
  const romawi = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  return romawi[bulan - 1];
};

export default function Home() {
  const [daftarArsip, setDaftarArsip] = useState<Arsip[]>([]);

  const [formData, setFormData] = useState({
    tanggal: '',
    jenis: 'SP',
    divisi: 'IT',
    keterangan: '',
    namaFile: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.tanggal) return alert('Tanggal wajib diisi!');

    const dateObj = new Date(formData.tanggal);
    const tahun = dateObj.getFullYear();
    const bulan = dateObj.getMonth() + 1;

    const suratTahunIni = daftarArsip.filter(arsip => arsip.tanggal.startsWith(tahun.toString()));
    const urutan = suratTahunIni.length + 1;

    const nomorUrutStr = urutan.toString().padStart(3, '0');
    const bulanRomawi = getBulanRomawi(bulan);

    const nomorSuratGenerated = `${nomorUrutStr}/${formData.jenis}/${formData.divisi}/${bulanRomawi}/${tahun}`;

    const arsipBaru: Arsip = {
      id: Date.now(),
      nomorSurat: nomorSuratGenerated,
      tanggal: formData.tanggal,
      jenis: formData.jenis,
      divisi: formData.divisi,
      keterangan: formData.keterangan,
      namaFile: formData.namaFile || '-'
    };

    // Tambahkan ke paling atas agar arsip terbaru langsung terlihat di HP
    setDaftarArsip([arsipBaru, ...daftarArsip]);
    setFormData({ ...formData, tanggal: '', keterangan: '', namaFile: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-12">
      {/* Container utama: Lebar maksimal dikunci agar rapi di desktop, tapi pas di HP */}
      <div className="max-w-md md:max-w-5xl mx-auto p-4 md:p-6 lg:p-8">

        {/* Header Mobile-Friendly */}
        <header className="text-center pt-4 pb-6 md:pb-10">
          <h1 className="text-2xl md:text-4xl font-extrabold text-indigo-950 tracking-tight">
            E-Kesekretariatan
          </h1>
          <p className="text-slate-500 text-sm md:text-base mt-2">
            Generator & Arsip Nomor Surat
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">

          {/* BAGIAN KIRI: Form Input */}
          <div className="md:col-span-5">
            <div className="bg-white p-5 md:p-7 rounded-3xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                Buat Surat Baru
              </h2>

              <form onSubmit={handleGenerate} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Tanggal Surat</label>
                  <input type="date" name="tanggal" value={formData.tanggal} onChange={handleInputChange} required
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Jenis</label>
                    <select name="jenis" value={formData.jenis} onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                      <option value="SP">SP (Pengajuan)</option>
                      <option value="SK">SK (Keputusan)</option>
                      <option value="SU">SU (Undangan)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Divisi</label>
                    <select name="divisi" value={formData.divisi} onChange={handleInputChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all">
                      <option value="IT">IT</option>
                      <option value="HRD">HRD</option>
                      <option value="FIN">Finance</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Keterangan (Opsional)</label>
                  <input type="text" name="keterangan" placeholder="Cth: Pengadaan Server..." value={formData.keterangan} onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Nama File Dokumen</label>
                  <input type="text" name="namaFile" placeholder="Cth: SP_Server.pdf" value={formData.namaFile} onChange={handleInputChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
                </div>

                <button type="submit"
                  className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-4 rounded-xl shadow-md shadow-indigo-200 transition-all text-sm md:text-base">
                  Generate Nomor & Simpan
                </button>
              </form>
            </div>
          </div>

          {/* BAGIAN KANAN: Daftar Arsip (Format Card untuk Mobile) */}
          <div className="md:col-span-7 mt-4 md:mt-0">
            <h2 className="text-lg font-bold text-slate-800 mb-4 px-1 flex items-center justify-between">
              Riwayat Terakhir
              <span className="text-xs font-normal text-slate-500 bg-slate-200 px-2 py-1 rounded-full">{daftarArsip.length} Arsip</span>
            </h2>

            {daftarArsip.length === 0 ? (
              <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-10 flex flex-col items-center justify-center text-center">
                <div className="bg-slate-50 p-4 rounded-full mb-3">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                </div>
                <p className="text-slate-500 text-sm">Belum ada surat yang diterbitkan.</p>
              </div>
            ) : (
              <div className="space-y-3 md:space-y-4">
                {daftarArsip.map((arsip) => (
                  <div key={arsip.id} className="bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-300 hover:shadow-md transition-all group">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-2 md:gap-0">

                      {/* Nomor Surat & Badges */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">{arsip.jenis}</span>
                          <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">{arsip.divisi}</span>
                        </div>
                        <p className="text-lg md:text-xl font-black text-slate-900 tracking-tight">
                          {arsip.nomorSurat}
                        </p>
                      </div>

                      {/* Tanggal di kanan pada desktop, di bawah pada mobile */}
                      <div className="text-slate-400 text-xs font-medium md:text-right mt-1 md:mt-0 flex items-center gap-1">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                        {arsip.tanggal}
                      </div>

                    </div>

                    <hr className="my-3 border-slate-100" />

                    {/* Detail Tambahan */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-slate-400 text-xs mb-0.5">Keterangan</p>
                        <p className="font-medium text-slate-700 truncate">{arsip.keterangan || '-'}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs mb-0.5">Nama Dokumen</p>
                        <p className="font-medium text-slate-700 truncate">{arsip.namaFile}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}