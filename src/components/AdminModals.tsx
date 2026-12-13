import React, { useState } from 'react';
import { formatDateTimeWib } from '../data/i18n';
import { JftFolder, VvipAccount } from '../types/jft';

interface AdminVerifyModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onSignInGoogle: () => Promise<void>;
}

export const AdminVerifyModal: React.FC<AdminVerifyModalProps> = ({
  isOpen,
  onCancel,
  onSignInGoogle,
}) => {
  const [signingIn, setSigningIn] = useState(false);

  if (!isOpen) return null;

  const handleClick = async () => {
    setSigningIn(true);
    try {
      await onSignInGoogle();
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b pb-2">
          <h3 className="font-bold text-base text-gray-900 flex items-center gap-2">
            <i className="fab fa-google text-red-500" />
            <span>Verifikasi Akun Google Admin</span>
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="text-gray-500 hover:text-black text-lg"
          >
            &times;
          </button>
        </div>
        <p className="text-xs text-gray-600 leading-relaxed">
          Masuk dengan akun Google Admin resmi Anda untuk membuka akses menu <strong>Pengaturan Admin</strong> (Folder Konfirmasi Email, membuat folder, mengarsipkan, dan mengedit soal).
        </p>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded"
          >
            Batal
          </button>
          <button
            type="button"
            disabled={signingIn}
            onClick={handleClick}
            className="bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white px-4 py-2 text-xs font-bold rounded shadow flex items-center gap-2"
          >
            <i className="fab fa-google" />
            <span>{signingIn ? 'Memverifikasi...' : 'Login dengan Google Admin'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface AdminHubModalProps {
  isOpen: boolean;
  vvipAccounts: VvipAccount[];
  vvipFolders: JftFolder[];
  onClose: () => void;
  onAdminLogout: () => Promise<void>;
  onApproveEmail: (email: string) => Promise<void>;
  onRejectEmail: (email: string) => Promise<void>;
  onDeleteAccount: (email: string) => Promise<void>;
  onOpenVvipFoldersPage: () => void;
  onEditFolder: (folderId: string) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const AdminHubModal: React.FC<AdminHubModalProps> = ({
  isOpen,
  vvipAccounts,
  vvipFolders,
  onClose,
  onAdminLogout,
  onApproveEmail,
  onRejectEmail,
  onDeleteAccount,
  onOpenVvipFoldersPage,
  onEditFolder,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState<'confirm_email' | 'question_editor'>('confirm_email');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const qLower = searchQuery.trim().toLowerCase();
  const pendingAll = vvipAccounts.filter((a) => a.status === 'pending');
  const approvedAll = vvipAccounts.filter((a) => a.status === 'approved');
  const activeJpCount = approvedAll.filter((a) => Boolean(a.jpId)).length;
  const now = Date.now();
  const onlineCount = approvedAll.filter(
    (a) => a.online && now - (a.lastSeen || 0) < 90000
  ).length;

  const matchesQuery = (acc: VvipAccount) => {
    if (!qLower) return true;
    return (
      (acc.email || '').toLowerCase().includes(qLower) ||
      (acc.fullName || '').toLowerCase().includes(qLower) ||
      (acc.jpId || '').toLowerCase().includes(qLower)
    );
  };

  const filteredPending = pendingAll.filter(matchesQuery);
  const filteredApproved = approvedAll.filter(matchesQuery);

  const handleCopy = (text: string, label: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => onToast(`${label} (${text}) berhasil disalin!`, 'success'))
        .catch(() => onToast(`${label}: ${text}`, 'info'));
    } else {
      onToast(`${label}: ${text}`, 'info');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-purple-200">
        {/* Header */}
        <div className="bg-gray-900 text-white px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            <i className="fas fa-cogs text-purple-400 text-lg" />
            <div>
              <h3 className="font-bold text-sm sm:text-base">Pengaturan Admin</h3>
              <p className="text-[11px] text-gray-400">
                Kelola Editor Soal VVIP, Folder Konfirmasi Email &amp; Database Peserta
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onAdminLogout}
              className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-3 py-1.5 rounded transition"
            >
              Logout Admin
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-gray-300 hover:text-white text-2xl leading-none px-1"
            >
              &times;
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-purple-50 border-b border-purple-200 px-4 sm:px-6 flex flex-wrap gap-2 py-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('confirm_email')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition ${
              activeTab === 'confirm_email'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'bg-white text-purple-900 border border-purple-200 hover:bg-purple-100'
            }`}
          >
            <i className="fas fa-folder-open" />
            <span>Folder Konfirmasi Email &amp; Akun</span>
            <span className="bg-amber-400 text-gray-900 text-[10px] font-extrabold px-2 py-0.2 rounded-full">
              {pendingAll.length}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('question_editor')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition ${
              activeTab === 'question_editor'
                ? 'bg-purple-700 text-white shadow-xs'
                : 'bg-white text-purple-900 border border-purple-200 hover:bg-purple-100'
            }`}
          >
            <i className="fas fa-edit" />
            <span>Akses Editor Soal Kisi-Kisi VVIP</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'confirm_email' ? (
            <div className="space-y-6">
              {/* 4 KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-amber-800">
                    Menunggu Konfirmasi (ACC)
                  </div>
                  <div className="text-2xl font-black text-amber-900 mt-0.5">
                    {pendingAll.length}
                  </div>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-purple-800">
                    Total Email Dikonfirmasi
                  </div>
                  <div className="text-2xl font-black text-purple-900 mt-0.5">
                    {approvedAll.length}
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-blue-800">
                    Akun Aktif (Punya ID JP)
                  </div>
                  <div className="text-2xl font-black text-blue-900 mt-0.5">{activeJpCount}</div>
                </div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5">
                  <div className="text-[11px] font-bold text-emerald-800">
                    Sedang Online Sekarang
                  </div>
                  <div className="text-2xl font-black text-emerald-700 mt-0.5">{onlineCount}</div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                  <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-xs" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari email, nama lengkap, atau ID JP yang sudah terdaftar..."
                    className="w-full bg-white border border-gray-300 focus:border-purple-600 rounded-lg pl-9 pr-4 py-2 text-xs sm:text-sm outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-semibold text-gray-600 hover:text-gray-900 px-3 py-2"
                >
                  Reset Pencarian
                </button>
              </div>

              {/* Pending Email Notifications */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                    <i className="fas fa-bell text-amber-500" />
                    <span>Email Pendaftar Menunggu Konfirmasi Admin</span>
                  </h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {filteredPending.length === 0 ? (
                    <div className="col-span-full bg-gray-50 border border-dashed border-gray-300 rounded-lg p-4 text-center text-xs text-gray-500">
                      Tidak ada email baru yang menunggu konfirmasi (ACC).
                    </div>
                  ) : (
                    filteredPending.map((acc) => (
                      <div
                        key={acc.email}
                        className="bg-amber-50/70 border border-amber-300 rounded-xl p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-xs sm:text-sm text-gray-900 truncate">
                            {acc.email}
                          </div>
                          <div className="text-[11px] text-gray-600 mt-0.5">
                            <i className="far fa-clock mr-1" />
                            Daftar: {formatDateTimeWib(acc.registeredAt)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onApproveEmail(acc.email)}
                            title="Konfirmasi / ACC Email"
                            className="w-9 h-9 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center shadow-xs transition"
                          >
                            <i className="fas fa-check" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onRejectEmail(acc.email)}
                            title="Tolak / Silang (Daftar Ulang)"
                            className="w-9 h-9 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold flex items-center justify-center shadow-xs transition"
                          >
                            <i className="fas fa-times" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Approved Accounts Table */}
              <div className="space-y-2.5 pt-2 border-t border-gray-200">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                    <i className="fas fa-table text-purple-700" />
                    <span>Tabel Akun Email Terkonfirmasi &amp; Data Identitas Peserta</span>
                  </h4>
                  <span className="text-[11px] text-gray-500">
                    Status Online diperbarui otomatis saat peserta membuka/menutup website
                  </span>
                </div>

                <div className="overflow-x-auto border border-gray-200 rounded-xl">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-purple-900 text-white">
                        <th className="py-2.5 px-3 font-bold">No</th>
                        <th className="py-2.5 px-3 font-bold">Status</th>
                        <th className="py-2.5 px-3 font-bold">Waktu &amp; Jam Daftar</th>
                        <th className="py-2.5 px-3 font-bold">Email</th>
                        <th className="py-2.5 px-3 font-bold">ID JP</th>
                        <th className="py-2.5 px-3 font-bold">Nama Lengkap</th>
                        <th className="py-2.5 px-3 font-bold">Tgl Lahir</th>
                        <th className="py-2.5 px-3 font-bold">Jenis Kelamin</th>
                        <th className="py-2.5 px-3 font-bold">Negara &amp; Alamat KTP</th>
                        <th className="py-2.5 px-3 font-bold text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {filteredApproved.length === 0 ? (
                        <tr>
                          <td colSpan={10} className="py-6 px-4 text-center text-gray-500 text-xs">
                            Belum ada data akun yang dikonfirmasi sesuai pencarian.
                          </td>
                        </tr>
                      ) : (
                        filteredApproved.map((acc, idx) => {
                          const isOnline =
                            acc.online && now - (acc.lastSeen || 0) < 90000;
                          return (
                            <tr key={acc.email} className="hover:bg-purple-50/40 transition">
                              <td className="py-2.5 px-3 font-bold text-gray-700">{idx + 1}</td>
                              <td className="py-2.5 px-3 whitespace-nowrap">
                                {isOnline ? (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                    Online
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-100 text-gray-600">
                                    <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                                    Offline
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap text-[11px] text-gray-600">
                                {formatDateTimeWib(acc.registeredAt)}
                              </td>
                              <td className="py-2.5 px-3 font-semibold text-gray-900">
                                <div className="flex items-center gap-1.5">
                                  <span>{acc.email}</span>
                                  <button
                                    type="button"
                                    onClick={() => handleCopy(acc.email, 'Email')}
                                    title="Copy Email"
                                    className="text-purple-600 hover:text-purple-900 p-1"
                                  >
                                    <i className="far fa-copy" />
                                  </button>
                                </div>
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap font-mono font-bold text-purple-800">
                                {acc.jpId ? (
                                  <div className="flex items-center gap-1.5">
                                    <span>{acc.jpId}</span>
                                    <button
                                      type="button"
                                      onClick={() => handleCopy(acc.jpId, 'ID JP')}
                                      title="Copy ID JP"
                                      className="text-purple-600 hover:text-purple-900 p-1"
                                    >
                                      <i className="far fa-copy" />
                                    </button>
                                  </div>
                                ) : (
                                  <span className="text-[11px] italic text-amber-700">
                                    Belum isi KTP
                                  </span>
                                )}
                              </td>
                              <td className="py-2.5 px-3 font-semibold text-gray-900">
                                {acc.fullName || '-'}
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap text-gray-700">
                                {acc.dob || '-'}
                              </td>
                              <td className="py-2.5 px-3 whitespace-nowrap text-gray-700">
                                {acc.gender || '-'}
                              </td>
                              <td className="py-2.5 px-3 text-gray-700 max-w-[200px]">
                                <div className="font-bold text-[11px] text-gray-800">
                                  {acc.country || '-'}
                                </div>
                                <div
                                  className="text-[11px] text-gray-600 truncate"
                                  title={acc.address || ''}
                                >
                                  {acc.address || '-'}
                                </div>
                              </td>
                              <td className="py-2.5 px-3 text-center whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => onDeleteAccount(acc.email)}
                                  className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white border border-red-200 px-2.5 py-1 rounded text-[11px] font-bold transition"
                                >
                                  <i className="fas fa-trash-alt mr-1" />
                                  Hapus
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-sm text-purple-950">
                    Manajemen Folder &amp; Editor Soal Kisi-Kisi VVIP
                  </h4>
                  <p className="text-xs text-purple-800 mt-0.5">
                    Pilih folder VVIP di bawah untuk mengedit soal, atau buat folder baru di halaman Kisi-Kisi VVIP.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenVvipFoldersPage();
                  }}
                  className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-4 py-2 rounded-lg shadow"
                >
                  Buka Halaman Folder VVIP
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {vvipFolders.map((f) => {
                  const total =
                    (f.sections?.[1]?.length || 0) +
                    (f.sections?.[2]?.length || 0) +
                    (f.sections?.[3]?.length || 0) +
                    (f.sections?.[4]?.length || 0);
                  return (
                    <div
                      key={f.id}
                      className="border border-purple-200 rounded-xl p-4 bg-white flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div>
                        <div className="font-bold text-sm text-gray-900">{f.title}</div>
                        <div className="text-[11px] text-gray-500">
                          Total {total} soal {f.archived ? '(Diarsipkan)' : ''}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onEditFolder(f.id);
                        }}
                        className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-3 py-2 rounded-lg"
                      >
                        <i className="fas fa-edit mr-1" />
                        Edit Soal
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
