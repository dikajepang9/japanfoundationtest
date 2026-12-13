import React from 'react';
import { JftFolder } from '../types/jft';

interface StartViewProps {
  folder: JftFolder;
  isFree: boolean;
  isAdmin: boolean;
  candidateName: string;
  onChangeCandidateName: (val: string) => void;
  capturedPhoto: string;
  onOpenCamera: () => void;
  onEditFolder: () => void;
  onBackHome: () => void;
  onStartExam: () => void;
}

export const StartView: React.FC<StartViewProps> = ({
  folder,
  isFree,
  isAdmin,
  candidateName,
  onChangeCandidateName,
  capturedPhoto,
  onOpenCamera,
  onEditFolder,
  onBackHome,
  onStartExam,
}) => {
  const c1 = (folder.sections?.[1] || []).length;
  const c2 = (folder.sections?.[2] || []).length;
  const c3 = (folder.sections?.[3] || []).length;
  const c4 = (folder.sections?.[4] || []).length;

  return (
    <div className="flex-1 flex flex-col bg-gray-100 min-h-screen">
      <header className="bg-black text-white px-6 py-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBackHome}
          className="text-gray-300 hover:text-white flex items-center gap-2 text-sm"
        >
          <i className="fas fa-arrow-left" /> Kembali ke Jenis Latihan Soal
        </button>
        <span className="text-xs text-gray-400">Prometric CBT Interface Simulation</span>
      </header>
      <div className="cbt-green text-white px-6 py-2 text-sm font-medium">
        Test: Japan Foundation Test For Basic: Japanese
      </div>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white max-w-2xl w-full rounded-lg shadow-lg border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#58852C]">
                  {isFree
                    ? 'Paket Latihan Soal Free (50 Soal Otomatis)'
                    : 'Paket Kisi Kisi VVIP Terpilih'}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900">{folder.title}</h2>
            </div>
            {!isFree && isAdmin && (
              <button
                type="button"
                onClick={onEditFolder}
                className="text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-3 py-2 rounded flex items-center gap-1.5"
              >
                <i className="fas fa-cog" /> Edit Soal Folder Ini
              </button>
            )}
          </div>

          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Nama Kandidat (Candidate Name):
              </label>
              <input
                type="text"
                value={candidateName}
                onChange={(e) => onChangeCandidateName(e.target.value)}
                placeholder="Masukkan nama lengkap Anda..."
                className="w-full border-2 border-gray-300 focus:border-[#58852C] rounded px-3.5 py-2.5 text-sm outline-none transition"
              />
            </div>

            {!isFree && (
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-extrabold text-purple-900 flex items-center gap-1.5">
                      <i className="fas fa-camera text-purple-700" />
                      <span>Verifikasi Foto Wajah Kandidat (Wajib Untuk Sertifikat)</span>
                    </div>
                    <p className="text-[11px] text-purple-700 mt-0.5">
                      Ambil foto langsung menggunakan kamera. Foto hanya berlaku 1x pengerjaan soal.
                    </p>
                  </div>
                  {capturedPhoto ? (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                      <i className="fas fa-check-circle mr-1" />
                      Terdaftar (Foto Siap)
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-red-100 text-red-700 border border-red-200">
                      Belum Foto
                    </span>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-36 h-44 bg-white border-2 border-dashed border-purple-300 rounded flex flex-col items-center justify-center text-center overflow-hidden shrink-0">
                    {capturedPhoto ? (
                      <img
                        src={capturedPhoto}
                        alt="Foto Kandidat"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <i className="fas fa-user-circle text-3xl text-purple-300 mb-1" />
                        <span className="text-[10px] text-gray-400 px-2">
                          Belum ada foto diambil
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex-1 space-y-2 text-center sm:text-left">
                    <button
                      type="button"
                      onClick={onOpenCamera}
                      className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-4 py-2.5 rounded-lg shadow inline-flex items-center gap-2 transition"
                    >
                      <i className="fas fa-camera" />
                      <span>{capturedPhoto ? 'Ambil Ulang Foto' : 'Ambil Foto'}</span>
                    </button>
                    <p className="text-[11px] text-gray-600">
                      Tidak mendukung upload galeri. Foto yang diambil akan otomatis tercetak pada Sertifikat Hasil Ujian.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded p-4 text-xs text-gray-700 space-y-2">
              <p className="font-bold text-blue-900 text-sm">
                <i className="fas fa-info-circle mr-1" /> Struktur &amp; Aturan Ujian (4 Sesi):
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Section 1: Moji &amp; Goi</strong> (Kosakata &amp; Huruf) - {c1} Soal
                </li>
                <li>
                  <strong>Section 2: Kaiwa &amp; Hyogen</strong> (Percakapan &amp; Ekspresi) - {c2} Soal
                </li>
                <li>
                  <strong>Section 3: Chokai</strong> (Mendengarkan) - {c3} Soal.{' '}
                  <em>
                    Catatan: Audio maksimal diputar 2x, wajib dijawab sebelum Next, dan tidak bisa kembali (Back).
                  </em>
                </li>
                <li>
                  <strong>Section 4: Dokkai</strong> (Membaca Pemahaman) - {c4} Soal
                </li>
                <li>
                  Total waktu ujian adalah <strong>60 menit</strong>. Jika waktu habis, ujian otomatis tertutup dan menampilkan skor akhir.
                </li>
              </ul>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onBackHome}
                className="px-5 py-2.5 border border-gray-300 rounded text-sm font-semibold text-gray-700 hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={onStartExam}
                className="cbt-green cbt-green-hover text-white px-8 py-2.5 rounded text-sm font-bold shadow flex items-center gap-2"
              >
                <span>Start Test</span>
                <i className="fas fa-chevron-right" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
