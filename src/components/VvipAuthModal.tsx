import React, { useEffect, useRef, useState } from 'react';
import { ADMIN_EMAILS } from '../firebase';
import { generateUniqueJpId } from '../data/i18n';
import {
  completeVvipAccountIdentity,
  deleteVvipAccountByEmail,
  getVvipAccountByEmail,
  registerPendingEmail,
  watchSingleVvipAccount,
} from '../services/firestoreService';
import { VvipAccount } from '../types/jft';

export type VvipAuthStep =
  | 'login'
  | 'register_email'
  | 'identity_form'
  | 'account_created'
  | 'forgot_jp'
  | 'delete_account';

interface VvipAuthModalProps {
  isOpen: boolean;
  initialStep: VvipAuthStep;
  existingAccounts: VvipAccount[];
  onClose: () => void;
  onLoginSuccess: (account: VvipAccount, enterVvip?: boolean) => void;
  onAccountCreated: (account: VvipAccount) => void;
  onAccountDeleted: (email: string) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

const STEP_TITLES: Record<VvipAuthStep, string> = {
  login: 'Login Kisi-Kisi VVIP (ID JP & Email)',
  register_email: 'Pendaftaran Email Baru (Konfirmasi Admin)',
  identity_form: 'Pengisian Data Identitas Sesuai KTP',
  account_created: 'Akun VVIP & ID JP Berhasil Dibuat',
  forgot_jp: 'Lupa ID JP & Email',
  delete_account: 'Hapus Akun VVIP',
};

export const VvipAuthModal: React.FC<VvipAuthModalProps> = ({
  isOpen,
  initialStep,
  existingAccounts,
  onClose,
  onLoginSuccess,
  onAccountCreated,
  onAccountDeleted,
  onToast,
}) => {
  const [step, setStep] = useState<VvipAuthStep>(initialStep);
  const [busy, setBusy] = useState(false);

  // Step 1: Login
  const [loginJpId, setLoginJpId] = useState('');
  const [loginEmail, setLoginEmail] = useState('');

  // Step 2: Register email (NO mailto / NO opening email client)
  const [regEmail, setRegEmail] = useState('');
  const [pendingCheckEmail, setPendingCheckEmail] = useState('');
  const [emailStatusBanner, setEmailStatusBanner] = useState<{
    kind: 'pending' | 'rejected' | 'already_registered';
    email: string;
  } | null>(null);

  // Step 3: Identity form
  const [idFullName, setIdFullName] = useState('');
  const [idCountry, setIdCountry] = useState('');
  const [idGender, setIdGender] = useState('');
  const [idDob, setIdDob] = useState('');
  const [idAddress, setIdAddress] = useState('');
  const [idConfirmEmail, setIdConfirmEmail] = useState('');
  const [showIdentityConfirmBox, setShowIdentityConfirmBox] = useState(false);
  const confirmBoxRef = useRef<HTMLDivElement>(null);

  // Step 4: Account Created
  const [createdAccount, setCreatedAccount] = useState<VvipAccount | null>(null);

  // Step 5: Forgot JP
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotResult, setForgotResult] = useState<VvipAccount | null>(null);

  // Step 6: Delete Account
  const [deleteEmail, setDeleteEmail] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
      setEmailStatusBanner(null);
      setShowIdentityConfirmBox(false);
      setForgotResult(null);
    }
  }, [isOpen, initialStep]);

  // Live listener for pending email approval status so user automatically advances when Admin approves
  useEffect(() => {
    if (!isOpen || step !== 'register_email' || !pendingCheckEmail) return;
    const unsub = watchSingleVvipAccount(
      pendingCheckEmail,
      (acc) => {
        if (!acc) return;
        if (acc.status === 'approved') {
          if (acc.jpId) {
            onToast('Akun Anda sudah aktif! Silakan login dengan ID JP & Email.', 'success');
            setLoginJpId(acc.jpId);
            setLoginEmail(acc.email);
            setPendingCheckEmail('');
            setStep('login');
          } else {
            setIdConfirmEmail(acc.email);
            setShowIdentityConfirmBox(false);
            setPendingCheckEmail('');
            setStep('identity_form');
            onToast('Email yang Anda daftarkan telah dikonfirmasi! Silakan isi identitas KTP.', 'success');
          }
        } else if (acc.status === 'rejected') {
          setEmailStatusBanner({ kind: 'rejected', email: acc.email });
        } else {
          setEmailStatusBanner({ kind: 'pending', email: acc.email });
        }
      },
      () => {
        // Ignore transient watch errors
      }
    );
    return () => unsub();
  }, [isOpen, step, pendingCheckEmail, onToast]);

  if (!isOpen) return null;

  const handleLogin = async () => {
    const jp = loginJpId.trim().toUpperCase();
    const email = loginEmail.trim().toLowerCase();
    if (!jp || !email) {
      onToast('Masukkan ID JP dan Email Anda.', 'error');
      return;
    }

    setBusy(true);
    try {
      const matched = await getVvipAccountByEmail(email);
      if (
        !matched ||
        matched.status !== 'approved' ||
        (matched.jpId || '').toUpperCase() !== jp
      ) {
        onToast('ID JP atau Email tidak cocok / belum terdaftar.', 'error');
        return;
      }
      onLoginSuccess(matched, true);
      onClose();
      onToast(`Selamat datang kembali, ${matched.fullName} (${matched.jpId})!`, 'success');
    } catch {
      onToast('Gagal memverifikasi login. Coba lagi.', 'error');
    } finally {
      setBusy(false);
    }
  };

  // Direct email registration into Pengaturan Admin (NO mailto, NO opening email client)
  const handleRegisterEmail = async () => {
    const email = regEmail.trim().toLowerCase();
    if (!email || !email.includes('@') || !email.includes('.')) {
      onToast('Masukkan alamat email yang valid.', 'error');
      return;
    }
    if (ADMIN_EMAILS.includes(email)) {
      onToast('Email ini adalah email Admin utama.', 'error');
      return;
    }

    setBusy(true);
    try {
      const res = await registerPendingEmail(email);
      setPendingCheckEmail(email);
      onAccountCreated(res.account);

      if (res.outcome === 'already_registered') {
        setEmailStatusBanner({ kind: 'already_registered', email });
        onToast(
          'Akun anda telah terdaftar. Hapus akun pada fitur login jika ingin mendaftar ulang.',
          'error'
        );
      } else if (res.outcome === 'approved_ready') {
        setIdConfirmEmail(res.account.email);
        setShowIdentityConfirmBox(false);
        setStep('identity_form');
        onToast('Email yang Anda daftarkan telah dikonfirmasi! Silakan isi identitas KTP.', 'success');
      } else if (res.outcome === 'already_pending') {
        setEmailStatusBanner({ kind: 'pending', email });
        onToast('Email sudah tercatat di Pengaturan Admin. Menunggu ACC admin.', 'info');
      } else {
        setEmailStatusBanner({ kind: 'pending', email });
        onToast(
          'Email berhasil didaftarkan dan otomatis masuk ke Pengaturan Admin. Menunggu konfirmasi admin!',
          'success'
        );
      }
    } catch {
      onToast('Gagal mendaftarkan email. Silakan coba lagi.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleCheckApprovalStatus = async () => {
    const email = (regEmail || pendingCheckEmail).trim().toLowerCase();
    if (!email) {
      onToast('Masukkan email yang Anda daftarkan terlebih dahulu.', 'error');
      return;
    }
    setPendingCheckEmail(email);
    setBusy(true);
    try {
      const found = await getVvipAccountByEmail(email);
      if (!found) {
        onToast('Email belum terdaftar. Klik tombol Daftar Email terlebih dahulu.', 'error');
        return;
      }
      if (found.status === 'approved') {
        if (found.jpId) {
          onToast('Akun Anda sudah aktif! Silakan login dengan ID JP & Email.', 'success');
          setLoginJpId(found.jpId);
          setLoginEmail(found.email);
          setStep('login');
        } else {
          setIdConfirmEmail(found.email);
          setShowIdentityConfirmBox(false);
          setStep('identity_form');
          onToast('Email yang Anda daftarkan telah dikonfirmasi! Silakan isi identitas KTP.', 'success');
        }
      } else if (found.status === 'rejected') {
        setEmailStatusBanner({ kind: 'rejected', email: found.email });
      } else {
        setEmailStatusBanner({ kind: 'pending', email: found.email });
        onToast('Masih menunggu konfirmasi (ACC) dari admin di Pengaturan.', 'info');
      }
    } catch {
      onToast('Gagal memeriksa status email.', 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleReviewIdentity = async () => {
    const fullName = idFullName.trim().toUpperCase();
    const country = idCountry.trim().toUpperCase();
    const gender = idGender.trim();
    const dob = idDob.trim();
    const address = idAddress.trim().toUpperCase();
    const confirmEmail = idConfirmEmail.trim().toLowerCase();

    if (!fullName || !country || !gender || !dob || !address || !confirmEmail) {
      onToast(
        'Semua data identitas (Nama, Negara, Tgl Lahir, Jenis Kelamin, Alamat KTP, & Email) wajib diisi.',
        'error'
      );
      return;
    }

    setBusy(true);
    try {
      const acc = await getVvipAccountByEmail(confirmEmail);
      if (!acc || acc.status !== 'approved') {
        onToast('Email tersebut belum dikonfirmasi oleh admin.', 'error');
        return;
      }
      if (acc.jpId) {
        onToast(
          'Akun anda telah terdaftar. Hapus akun pada fitur login jika ingin mendaftar ulang.',
          'error'
        );
        return;
      }
      setShowIdentityConfirmBox(true);
      setTimeout(() => {
        confirmBoxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }, 60);
    } finally {
      setBusy(false);
    }
  };

  const handleFinalizeCreateJpAccount = async () => {
    const fullName = idFullName.trim().toUpperCase();
    const country = idCountry.trim().toUpperCase();
    const gender = idGender.trim();
    const dob = idDob.trim();
    const address = idAddress.trim().toUpperCase();
    const confirmEmail = idConfirmEmail.trim().toLowerCase();

    setBusy(true);
    try {
      const jpId = generateUniqueJpId(existingAccounts);
      const updated = await completeVvipAccountIdentity(confirmEmail, {
        jpId,
        fullName,
        country,
        gender,
        dob,
        address,
      });
      setCreatedAccount(updated);
      setPendingCheckEmail('');
      onAccountCreated(updated);
      setStep('account_created');
      onToast(`Selamat! Akun berhasil dibuat dengan ID ${updated.jpId}`, 'success');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Gagal membuat ID JP.';
      onToast(msg, 'error');
    } finally {
      setBusy(false);
    }
  };

  const handleRecoverJpId = async () => {
    const email = forgotEmail.trim().toLowerCase();
    if (!email) {
      onToast('Masukkan email yang telah terdaftar.', 'error');
      return;
    }
    setBusy(true);
    try {
      const found = await getVvipAccountByEmail(email);
      if (!found || found.status !== 'approved') {
        setForgotResult(null);
        onToast('Email tidak ditemukan atau belum dikonfirmasi oleh admin.', 'error');
        return;
      }
      if (!found.jpId) {
        setForgotResult(null);
        onToast(
          'Email sudah di-ACC tetapi identitas KTP belum diisi. Silakan lanjutkan pengisian identitas.',
          'info'
        );
        setIdConfirmEmail(found.email);
        setShowIdentityConfirmBox(false);
        setStep('identity_form');
        return;
      }
      setForgotResult(found);
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteAccount = async () => {
    const email = deleteEmail.trim().toLowerCase();
    if (!email) {
      onToast('Masukkan Email akun yang ingin dihapus.', 'error');
      return;
    }
    setBusy(true);
    try {
      const deleted = await deleteVvipAccountByEmail(email);
      if (!deleted) {
        onToast('Email tidak ditemukan dalam daftar akun.', 'error');
        return;
      }
      setDeleteEmail('');
      onAccountDeleted(email);
      setStep('login');
      onToast(
        'Akun sudah aman dihapus! Anda sekarang bisa daftar ulang dan mengisi identitas baru lagi.',
        'success'
      );
    } catch {
      onToast('Gagal menghapus akun.', 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/65 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-purple-200">
        {/* Top Bar */}
        <div className="bg-purple-800 text-white px-5 py-3.5 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <i className="fas fa-crown text-amber-300" />
            <h3 className="font-bold text-sm sm:text-base">{STEP_TITLES[step]}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          {/* STEP 1: LOGIN */}
          {step === 'login' && (
            <div className="space-y-4">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3.5 text-xs text-purple-900">
                Masukkan <strong>ID JP</strong> dan <strong>Email</strong> yang sudah terdaftar untuk membuka Kisi-Kisi VVIP. Jika belum memiliki akun, silakan daftar email terlebih dahulu.
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">ID JP Anda:</label>
                  <input
                    type="text"
                    value={loginJpId}
                    onChange={(e) => setLoginJpId(e.target.value.toUpperCase())}
                    placeholder="Contoh: JP2507163"
                    className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3.5 py-2.5 text-sm uppercase font-mono outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Terdaftar:
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3.5 py-2.5 text-sm outline-none"
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={handleLogin}
                className="w-full bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-sm shadow transition"
              >
                Login ke Kisi-Kisi VVIP
              </button>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-200 text-xs">
                <button
                  type="button"
                  onClick={() => setStep('forgot_jp')}
                  className="text-purple-700 hover:underline font-semibold"
                >
                  <i className="fas fa-key mr-1" />
                  Lupa ID JP &amp; Email?
                </button>
                <button
                  type="button"
                  onClick={() => setStep('delete_account')}
                  className="text-red-600 hover:underline font-semibold"
                >
                  <i className="fas fa-user-times mr-1" />
                  Hapus Akun
                </button>
              </div>

              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 text-center space-y-2">
                <p className="text-xs text-gray-600">
                  Belum punya ID JP dan belum mendaftarkan email?
                </p>
                <button
                  type="button"
                  onClick={() => setStep('register_email')}
                  className="w-full bg-[#58852C] hover:bg-[#496f24] text-white font-bold py-2 rounded-lg text-xs shadow-xs transition"
                >
                  <i className="fas fa-user-plus mr-1.5" />
                  Daftar Email Baru (Konfirmasi Admin)
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DAFTAR EMAIL (DIRECT SAVE TO PENGATURAN ADMIN - NO MAILTO) */}
          {step === 'register_email' && (
            <div className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3.5 text-xs text-amber-900 space-y-1">
                <div className="font-bold">
                  <i className="fas fa-info-circle mr-1" />
                  Tahap 1: Pendaftaran Email untuk Konfirmasi Admin
                </div>
                <p>
                  Masukkan email Anda lalu klik <strong>Daftar Email</strong>. Data email akan otomatis tersimpan di menu <strong>Pengaturan Admin</strong> untuk dikonfirmasi (ACC) sebelum mengisi data identitas KTP.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Masukkan Email Anda:
                </label>
                <input
                  type="email"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="contoh@gmail.com"
                  className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3.5 py-2.5 text-sm outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleRegisterEmail}
                  className="flex-1 bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm shadow transition"
                >
                  <i className="fas fa-check-circle mr-1.5" />
                  Daftar Email
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={handleCheckApprovalStatus}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm shadow transition"
                >
                  <i className="fas fa-sync-alt mr-1.5" />
                  Cek Status ACC
                </button>
              </div>

              {emailStatusBanner && (
                <>
                  {emailStatusBanner.kind === 'already_registered' && (
                    <div className="rounded-lg p-4 text-xs space-y-2 border border-red-300 bg-red-50 text-red-900">
                      <div className="font-bold text-sm flex items-center gap-1.5 text-red-700">
                        <i className="fas fa-exclamation-triangle" />
                        <span>Akun anda telah terdaftar</span>
                      </div>
                      <p>
                        Email <strong>{emailStatusBanner.email}</strong> sudah terdaftar sebelumnya dan tidak dapat digunakan untuk mendaftar lagi.
                      </p>
                      <p className="text-[11px] text-red-800">
                        Untuk mendaftarkan ulang email ini lagi, silakan hapus akun terlebih dahulu melalui menu <strong>Hapus Akun</strong> pada halaman Login.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteEmail(emailStatusBanner.email);
                          setStep('delete_account');
                        }}
                        className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded text-xs shadow-xs"
                      >
                        Ke Fitur Hapus Akun
                      </button>
                    </div>
                  )}

                  {emailStatusBanner.kind === 'pending' && (
                    <div className="rounded-lg p-4 text-xs space-y-1.5 border border-amber-300 bg-amber-50 text-amber-900">
                      <div className="font-bold flex items-center gap-1.5">
                        <i className="fas fa-hourglass-half text-amber-600 animate-spin" />
                        <span>Menunggu Konfirmasi (ACC) dari Admin</span>
                      </div>
                      <p>
                        Email <strong>{emailStatusBanner.email}</strong> sudah otomatis tercatat di <strong>Pengaturan Admin</strong> dan siap dikonfirmasi oleh admin.
                      </p>
                      <p className="text-[11px] text-amber-800">
                        Tampilan formulir identitas akan terbuka otomatis segera setelah dikonfirmasi oleh admin, atau klik tombol <strong>Cek Status ACC</strong>.
                      </p>
                    </div>
                  )}

                  {emailStatusBanner.kind === 'rejected' && (
                    <div className="rounded-lg p-4 text-xs space-y-1.5 border border-red-300 bg-red-50 text-red-900">
                      <div className="font-bold flex items-center gap-1.5">
                        <i className="fas fa-times-circle text-red-600" />
                        <span>Pendaftaran Email Tidak Dikonfirmasi (Ditolak)</span>
                      </div>
                      <p>
                        Email <strong>{emailStatusBanner.email}</strong> tidak dikonfirmasi oleh admin. Silakan periksa kembali email Anda dan klik <strong>Daftar Email</strong> untuk mendaftar ulang.
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* Instagram Admin option */}
              <div className="bg-gradient-to-r from-pink-50 via-purple-50 to-indigo-50 border border-pink-200 rounded-xl p-4 text-center space-y-2.5 shadow-2xs">
                <a
                  href="https://www.instagram.com/dikaadake/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-700 hover:opacity-95 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-sm transition"
                >
                  <i className="fab fa-instagram text-base" />
                  <span>Instagram: @dikaadake</span>
                </a>
                <p className="text-xs font-semibold text-gray-700 leading-relaxed px-2">
                  DM akun Instagram admin jika akun email anda belum di konfirmasi.
                </p>
              </div>

              <div className="pt-3 border-t border-gray-200 flex justify-between items-center text-xs">
                <button
                  type="button"
                  onClick={() => setStep('login')}
                  className="text-gray-600 hover:text-gray-900 font-semibold"
                >
                  <i className="fas fa-arrow-left mr-1" />
                  Kembali ke Login ID JP
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: IDENTITY FORM */}
          {step === 'identity_form' && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-300 rounded-lg p-3.5 text-xs text-green-900">
                <div className="font-bold text-sm flex items-center gap-1.5">
                  <i className="fas fa-check-circle text-green-600" />
                  <span>Email yang Anda daftarkan telah dikonfirmasi!</span>
                </div>
                <p className="mt-1">
                  Silakan lengkapi data identitas di bawah ini sesuai dengan <strong>KTP</strong> (ketikan Nama, Negara, dan Alamat otomatis menggunakan <strong>HURUF BESAR</strong>).
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Nama Lengkap (Sesuai KTP):
                  </label>
                  <input
                    type="text"
                    value={idFullName}
                    onChange={(e) => setIdFullName(e.target.value.toUpperCase())}
                    placeholder="MASUKKAN NAMA LENGKAP SESUAI KTP..."
                    className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3 py-2 text-sm uppercase outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Negara (Nationality):
                    </label>
                    <input
                      type="text"
                      value={idCountry}
                      onChange={(e) => setIdCountry(e.target.value.toUpperCase())}
                      placeholder="CONTOH: INDONESIA"
                      className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3 py-2 text-sm uppercase outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-700 mb-1">
                      Jenis Kelamin (Sesuai KTP):
                    </label>
                    <select
                      value={idGender}
                      onChange={(e) => setIdGender(e.target.value)}
                      className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3 py-2 text-sm bg-white outline-none"
                    >
                      <option value="">-- Pilih Jenis Kelamin --</option>
                      <option value="Laki-laki">Laki-laki (Male)</option>
                      <option value="Perempuan">Perempuan (Female)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Tanggal, Bulan, dan Tahun Lahir (Sesuai KTP):
                  </label>
                  <input
                    type="date"
                    value={idDob}
                    onChange={(e) => setIdDob(e.target.value)}
                    className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3 py-2 text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Alamat Lengkap (Sesuai KTP):
                  </label>
                  <textarea
                    rows={2}
                    value={idAddress}
                    onChange={(e) => setIdAddress(e.target.value.toUpperCase())}
                    placeholder="MASUKKAN ALAMAT LENGKAP SESUAI KTP..."
                    className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3 py-2 text-sm uppercase outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Masukkan Kembali Email yang Telah Dikonfirmasi:
                  </label>
                  <input
                    type="email"
                    value={idConfirmEmail}
                    onChange={(e) => setIdConfirmEmail(e.target.value)}
                    placeholder="Masukkan email yang sudah di-ACC..."
                    className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3 py-2 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-300 rounded-lg p-3 text-[11px] text-amber-950 space-y-1.5">
                <div className="font-bold text-amber-900">
                  <i className="fas fa-exclamation-circle mr-1" />
                  Informasi Penting Pendaftaran Akun:
                </div>
                <p>
                  Akun yang telah didaftarkan tidak bisa didaftarkan kembali kecuali akun tersebut dihapus pada fitur login, dan harus mendaftarkan ulang serta dikonfirmasi kembali jika ingin mendaftarkan akun Anda.
                </p>
                <div className="pt-1.5 border-t border-amber-200 flex flex-col gap-0.5 text-gray-800">
                  <div>
                    <strong>Instagram:</strong>{' '}
                    <a
                      href="https://www.instagram.com/dikaadake/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-700 font-bold hover:underline"
                    >
                      dikaadake
                    </a>
                  </div>
                  <div className="text-gray-600">
                    Silahkan DM akun tersebut apabila ada kendala dan hal-hal yang ditanyakan.
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={busy}
                onClick={handleReviewIdentity}
                className="w-full bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-sm shadow transition"
              >
                Daftar
              </button>

              {showIdentityConfirmBox && (
                <div
                  ref={confirmBoxRef}
                  className="border-2 border-amber-400 bg-amber-50 rounded-xl p-4 space-y-3"
                >
                  <div className="text-xs font-extrabold text-amber-900 flex items-center gap-1.5">
                    <i className="fas fa-exclamation-triangle text-amber-600" />
                    <span>Pastikan Data Identitas yang Didaftarkan Sudah Sesuai!</span>
                  </div>
                  <p className="text-[11px] text-amber-800">
                    Periksa kembali data KTP Anda di bawah ini. Jika sudah dipastikan benar, silakan klik tombol <strong>Daftar</strong> di bagian paling bawah.
                  </p>
                  <div className="bg-white rounded-lg p-3 border border-amber-200 text-xs space-y-1.5 text-gray-800">
                    <div>
                      <span className="text-gray-500">Nama Lengkap:</span>{' '}
                      <strong>{idFullName.trim().toUpperCase()}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500">Negara:</span>{' '}
                      <strong>{idCountry.trim().toUpperCase()}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500">Tanggal Lahir:</span>{' '}
                      <strong>{idDob}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500">Jenis Kelamin:</span>{' '}
                      <strong>{idGender}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500">Alamat KTP:</span>{' '}
                      <strong>{idAddress.trim().toUpperCase()}</strong>
                    </div>
                    <div>
                      <span className="text-gray-500">Email Terkonfirmasi:</span>{' '}
                      <strong>{idConfirmEmail.trim().toLowerCase()}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleFinalizeCreateJpAccount}
                    className="w-full cbt-green cbt-green-hover disabled:opacity-60 text-white font-extrabold py-3 rounded-lg text-sm shadow-md transition"
                  >
                    <i className="fas fa-check-double mr-1.5" />
                    Daftar &amp; Buat ID JP Sekarang
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: ACCOUNT CREATED */}
          {step === 'account_created' && createdAccount && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-purple-700 to-indigo-800 text-white rounded-xl p-5 text-center space-y-3 shadow-lg">
                <div className="w-12 h-12 rounded-full bg-white/20 mx-auto flex items-center justify-center text-2xl">
                  <i className="fas fa-check-circle text-emerald-300" />
                </div>
                <h4 className="font-extrabold text-lg">Selamat! Akun Telah Dibuat</h4>
                <div className="bg-white/15 backdrop-blur-xs rounded-lg p-3.5 border border-white/25 space-y-1.5">
                  <div className="text-[11px] uppercase tracking-wider text-purple-200">
                    ID JP Anda
                  </div>
                  <div className="text-2xl sm:text-3xl font-black tracking-widest font-mono text-amber-300 select-all">
                    {createdAccount.jpId}
                  </div>
                  <div className="pt-2 border-t border-white/20 text-xs space-y-0.5">
                    <div>
                      <span className="text-purple-200">Nama Lengkap:</span>{' '}
                      <strong>{createdAccount.fullName}</strong>
                    </div>
                    <div>
                      <span className="text-purple-200">Email:</span>{' '}
                      <strong>{createdAccount.email}</strong>
                    </div>
                  </div>
                </div>
                <div className="bg-amber-400/20 border border-amber-300/50 rounded-lg p-2.5 text-[11px] text-amber-100 font-semibold">
                  <i className="fas fa-camera mr-1" />
                  Screenshot halaman ini untuk mengamankan ID JP dan email Anda apabila lupa.
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onLoginSuccess(createdAccount, true);
                  onClose();
                }}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                <span>&times; Tutup &amp; Masuk ke Kisi-Kisi VVIP</span>
              </button>
            </div>
          )}

          {/* STEP 5: FORGOT JP */}
          {step === 'forgot_jp' && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3.5 text-xs text-blue-900">
                Masukkan email yang telah didaftarkan dan sudah dikonfirmasi oleh admin untuk menampilkan kembali <strong>ID JP</strong> Anda.
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Email Terdaftar:
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full border border-gray-300 focus:border-purple-600 rounded-lg px-3.5 py-2.5 text-sm outline-none"
                />
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleRecoverJpId}
                className="w-full bg-purple-700 hover:bg-purple-800 disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm shadow"
              >
                Tampilkan ID JP Saya
              </button>
              {forgotResult && (
                <div className="bg-green-50 border border-green-300 rounded-lg p-4 text-center space-y-1">
                  <div className="text-xs text-green-800">
                    ID JP Terdaftar untuk <strong>{forgotResult.email}</strong>:
                  </div>
                  <div className="text-2xl font-black font-mono text-purple-900 tracking-wider select-all">
                    {forgotResult.jpId}
                  </div>
                  <div className="text-[11px] text-gray-600">
                    Nama: <strong>{forgotResult.fullName}</strong>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={() => setStep('login')}
                className="text-xs text-gray-600 hover:text-gray-900 font-semibold"
              >
                <i className="fas fa-arrow-left mr-1" />
                Kembali ke Login
              </button>
            </div>
          )}

          {/* STEP 6: DELETE ACCOUNT */}
          {step === 'delete_account' && (
            <div className="space-y-4">
              <div className="bg-red-50 border border-red-200 rounded-lg p-3.5 text-xs text-red-900">
                <strong>Hapus Akun Permanen:</strong> Masukkan email yang ingin dihapus lalu klik <strong>Hapus Akun</strong>. Jika sudah dihapus, akun sudah aman dan Anda bisa mendaftar ulang kembali serta mengisi identitas baru lagi.
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Masukkan Email Akun:
                </label>
                <input
                  type="email"
                  value={deleteEmail}
                  onChange={(e) => setDeleteEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full border border-gray-300 focus:border-red-500 rounded-lg px-3.5 py-2.5 text-sm outline-none"
                />
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleDeleteAccount}
                className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm shadow"
              >
                Hapus Akun
              </button>
              <button
                type="button"
                onClick={() => setStep('login')}
                className="text-xs text-gray-600 hover:text-gray-900 font-semibold"
              >
                <i className="fas fa-arrow-left mr-1" />
                Kembali ke Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
