import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { ADMIN_EMAILS, auth } from './firebase';
import { generateFree50Folders } from './data/freeFolders';
import { createDefaultFolderData } from './data/i18n';
import {
  adminSetVvipAccountStatus,
  deleteVvipAccountByEmail,
  deleteVvipFolderFromFirestore,
  fetchAllVvipFolders,
  getVvipAccountByEmail,
  loadLocalFolders,
  loadLocalVvipAccounts,
  loadSavedVvipSession,
  saveLocalFolders,
  saveVvipSession,
  saveVvipFolderToFirestore,
  subscribeAllVvipAccounts,
  updateVvipPresence,
} from './services/firestoreService';
import {
  ExamAnswerEntry,
  HomeCategoryView,
  HomeFolderViewMode,
  HomeLanguageCode,
  JftFolder,
  ResultSummary,
  ReviewItem,
  SectionStat,
  ToastMessage,
  ViewName,
  VvipAccount,
} from './types/jft';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomeView } from './components/HomeView';
import { StartView } from './components/StartView';
import { ExamView } from './components/ExamView';
import { EditorView } from './components/EditorView';
import { ResultView } from './components/ResultView';
import { CertificateView } from './components/CertificateView';
import { VvipAuthModal, VvipAuthStep } from './components/VvipAuthModal';
import { AdminHubModal, AdminVerifyModal } from './components/AdminModals';
import {
  CreateFolderModal,
  ImageCropModal,
  LiveCameraModal,
  NextSectionModal,
  OverviewGridModal,
  UserProfileModal,
  YourLanguageModal,
} from './components/ExamAndProfileModals';

function AppContent() {
  // Navigation & Home state
  const [currentView, setCurrentView] = useState<ViewName>('home');
  const [homeCategoryView, setHomeCategoryView] = useState<HomeCategoryView>('root');
  const [homeFolderViewMode, setHomeFolderViewMode] = useState<HomeFolderViewMode>('active');
  const [homeLang, setHomeLang] = useState<HomeLanguageCode>('ja');

  // Folders state
  const [vvipFolders, setVvipFolders] = useState<JftFolder[]>(() => loadLocalFolders());
  const freeFolders = useMemo(() => generateFree50Folders(), []);
  const [activeFolderId, setActiveFolderId] = useState<string | null>(null);

  // Auth & Admin state
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const isAdmin = Boolean(adminEmail);
  const [vvipAccounts, setVvipAccounts] = useState<VvipAccount[]>(() => loadLocalVvipAccounts());
  const [loggedInVvipAccount, setLoggedInVvipAccount] = useState<VvipAccount | null>(null);

  // Pending admin action callback after Google Admin verification
  const adminActionRef = useRef<(() => void) | null>(null);

  // Modals state
  const [showAdminVerifyModal, setShowAdminVerifyModal] = useState(false);
  const [showAdminHubModal, setShowAdminHubModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [vvipAuthState, setVvipAuthState] = useState<{ open: boolean; step: VvipAuthStep }>({
    open: false,
    step: 'login',
  });
  const [showCreateFolderModal, setShowCreateFolderModal] = useState(false);
  const [showLiveCameraModal, setShowLiveCameraModal] = useState(false);
  const [showNextSectionModal, setShowNextSectionModal] = useState(false);
  const [langModalState, setLangModalState] = useState<{ open: boolean; slot: 1 | 2 }>({
    open: false,
    slot: 1,
  });
  const [showOverviewGridModal, setShowOverviewGridModal] = useState(false);
  const [cropperState, setCropperState] = useState<{
    open: boolean;
    src: string | null;
    onApply: ((url: string) => void) | null;
  }>({ open: false, src: null, onApply: null });

  // Editor state
  const [editorFolderId, setEditorFolderId] = useState<string | null>(null);
  const [editorReturnView, setEditorReturnView] = useState<ViewName>('home');

  // Exam & Candidate state
  const [candidateName, setCandidateName] = useState<string>('');
  const [capturedPhoto, setCapturedPhoto] = useState<string>('');
  const [examPhoto, setExamPhoto] = useState<string>('');
  const [currentSection, setCurrentSection] = useState<number>(1);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [timerSeconds, setTimerSeconds] = useState<number>(3600);
  const [answers, setAnswers] = useState<Record<number, Record<number, ExamAnswerEntry>>>({
    1: {},
    2: {},
    3: {},
    4: {},
  });
  const [flags, setFlags] = useState<Record<number, Record<number, boolean>>>({
    1: {},
    2: {},
    3: {},
    4: {},
  });
  const [audioPlayCounts, setAudioPlayCounts] = useState<Record<string, number>>({});
  const [lastResultSummary, setLastResultSummary] = useState<ResultSummary | null>(null);

  // Loading & Toasts
  const [loadingText, setLoadingText] = useState<string | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback(
    (message: string, type: 'info' | 'success' | 'error' = 'info') => {
      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  // Active folder helper
  const activeFolder = useMemo(() => {
    if (activeFolderId) {
      const v = vvipFolders.find((f) => f.id === activeFolderId);
      if (v) return v;
      const fr = freeFolders.find((f) => f.id === activeFolderId);
      if (fr) return fr;
    }
    return vvipFolders[0] || freeFolders[0] || null;
  }, [activeFolderId, vvipFolders, freeFolders]);

  const isCurrentFolderFree = Boolean(
    activeFolder && (activeFolder.isFree || activeFolder.category === 'free')
  );

  const editorFolder = useMemo(() => {
    if (editorFolderId) {
      return vvipFolders.find((f) => f.id === editorFolderId) || vvipFolders[0] || null;
    }
    return activeFolder && !activeFolder.isFree ? activeFolder : vvipFolders[0] || null;
  }, [editorFolderId, vvipFolders, activeFolder]);

  // 1. Firebase Auth Listener (Admin detection)
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (user && !user.isAnonymous && user.email) {
        const emailLower = user.email.toLowerCase();
        if (ADMIN_EMAILS.includes(emailLower)) {
          setAdminEmail(emailLower);
          if (adminActionRef.current) {
            const pending = adminActionRef.current;
            adminActionRef.current = null;
            pending();
          }
        } else {
          setAdminEmail(null);
          await signOut(auth).catch(() => {});
          showToast('Maaf anda tidak bisa mengakses fitur ini', 'error');
        }
      } else {
        setAdminEmail(null);
      }
    });
    return () => unsub();
  }, [showToast]);

  // 2. Load VVIP folders from Firestore on startup (ensure Jitensha default if empty)
  useEffect(() => {
    let active = true;
    fetchAllVvipFolders()
      .then((loaded) => {
        if (!active) return;
        if (loaded.length > 0) {
          setVvipFolders(loaded);
          saveLocalFolders(loaded);
        }
      })
      .catch(() => {
        // Fallback to local folders already loaded
      });
    return () => {
      active = false;
    };
  }, []);

  // 3. Subscribe to all VVIP accounts when Admin is authenticated
  useEffect(() => {
    if (!isAdmin) return;
    const unsub = subscribeAllVvipAccounts((accounts) => {
      setVvipAccounts(accounts);
    });
    return () => unsub();
  }, [isAdmin]);

  // 4. Restore saved VVIP session & run presence heartbeat
  useEffect(() => {
    const saved = loadSavedVvipSession();
    if (!saved) return;
    getVvipAccountByEmail(saved.email)
      .then((acc) => {
        if (
          acc &&
          acc.status === 'approved' &&
          (acc.jpId || '').toUpperCase() === saved.jpId.toUpperCase()
        ) {
          setLoggedInVvipAccount(acc);
          setCandidateName((prev) => prev || acc.fullName || '');
          updateVvipPresence(acc.email, true);
        } else {
          saveVvipSession(null);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!loggedInVvipAccount?.email) return;
    const email = loggedInVvipAccount.email;

    const sendOnline = () => updateVvipPresence(email, true);
    const interval = setInterval(sendOnline, 25000);

    const handleVisibility = () => {
      updateVvipPresence(email, document.visibilityState === 'visible');
    };
    const handleUnload = () => {
      updateVvipPresence(email, false);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('beforeunload', handleUnload);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('beforeunload', handleUnload);
    };
  }, [loggedInVvipAccount?.email]);

  // Helper: Require Admin Auth before running protected admin actions
  const runWithAdminAuth = useCallback(
    (action: () => void) => {
      if (isAdmin) {
        action();
        return;
      }
      adminActionRef.current = action;
      setShowAdminVerifyModal(true);
    },
    [isAdmin]
  );

  const handleGoogleAdminSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await signInWithPopup(auth, provider);
      const emailLower = (result.user.email || '').toLowerCase();
      if (!ADMIN_EMAILS.includes(emailLower)) {
        await signOut(auth).catch(() => {});
        adminActionRef.current = null;
        setShowAdminVerifyModal(false);
        showToast('Maaf anda tidak bisa mengakses fitur ini', 'error');
        return;
      }
      setShowAdminVerifyModal(false);
      setAdminEmail(emailLower);
      showToast('Login Admin berhasil! Akses Editor & Pengaturan terbuka.', 'success');
      if (adminActionRef.current) {
        const pending = adminActionRef.current;
        adminActionRef.current = null;
        pending();
      }
    } catch {
      showToast('Verifikasi Google Admin dibatalkan atau gagal.', 'error');
    }
  };

  const handleAdminLogout = async () => {
    await signOut(auth).catch(() => {});
    setAdminEmail(null);
    setShowAdminHubModal(false);
    if (currentView === 'editor') {
      setCurrentView('home');
    }
    showToast('Anda telah keluar dari mode Admin.', 'info');
  };

  // Folder & Exam helpers
  const isVvipAuthorized = Boolean(isAdmin || (loggedInVvipAccount && loggedInVvipAccount.jpId));

  const handleSetCategoryView = (cat: HomeCategoryView) => {
    if (cat === 'vvip' && !isVvipAuthorized) {
      setVvipAuthState({ open: true, step: 'login' });
      showToast(
        'Silakan login menggunakan ID JP & Email, atau daftar email untuk mengakses Kisi-Kisi VVIP.',
        'info'
      );
      return;
    }
    setHomeCategoryView(cat);
  };

  const handleSelectFolder = (folderId: string) => {
    const isVvipFolder = vvipFolders.some((f) => f.id === folderId);
    if (isVvipFolder && !isVvipAuthorized) {
      setVvipAuthState({ open: true, step: 'login' });
      showToast(
        'Silakan login dengan ID JP & Email atau daftar email terlebih dahulu untuk membuka Kisi-Kisi VVIP.',
        'error'
      );
      return;
    }
    setActiveFolderId(folderId);
    setCapturedPhoto('');
    if (loggedInVvipAccount?.fullName) {
      setCandidateName((prev) => prev || loggedInVvipAccount.fullName);
    }
    setCurrentView('start');
  };

  const handleCreateFolderConfirm = async (title: string) => {
    if (!title) {
      showToast('Nama folder tidak boleh kosong.', 'error');
      return;
    }
    setShowCreateFolderModal(false);
    setLoadingText('Membuat folder di Kisi Kisi VVIP...');
    try {
      const newFolder = createDefaultFolderData(title);
      newFolder.category = 'vvip';
      newFolder.isFree = false;
      const updated = [...vvipFolders, newFolder];
      setVvipFolders(updated);
      saveLocalFolders(updated);
      await saveVvipFolderToFirestore(newFolder);
      setHomeCategoryView('vvip');
      showToast(`Folder "${title}" otomatis ditambahkan ke Kisi Kisi VVIP!`, 'success');
    } catch {
      showToast('Gagal menyimpan folder ke database.', 'error');
    } finally {
      setLoadingText(null);
    }
  };

  const handleToggleArchiveFolder = async (folderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    runWithAdminAuth(async () => {
      const target = vvipFolders.find((f) => f.id === folderId);
      if (!target) return;
      const nextArchived = !target.archived;
      setLoadingText(nextArchived ? 'Mengarsipkan folder...' : 'Mengembalikan folder...');
      try {
        const updatedFolder = { ...target, archived: nextArchived, updatedAt: Date.now() };
        const updatedList = vvipFolders.map((f) => (f.id === folderId ? updatedFolder : f));
        setVvipFolders(updatedList);
        saveLocalFolders(updatedList);
        await saveVvipFolderToFirestore(updatedFolder);
        showToast(
          nextArchived
            ? `Folder "${target.title}" diarsipkan.`
            : `Folder "${target.title}" dikembalikan ke daftar aktif.`,
          'success'
        );
      } catch {
        showToast('Gagal mengubah status arsip folder.', 'error');
      } finally {
        setLoadingText(null);
      }
    });
  };

  const handleDeleteFolder = async (folderId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    runWithAdminAuth(async () => {
      if (vvipFolders.length <= 1) {
        showToast('Minimal harus ada 1 folder soal.', 'error');
        return;
      }
      setLoadingText('Menghapus folder...');
      try {
        const remaining = vvipFolders.filter((f) => f.id !== folderId);
        setVvipFolders(remaining);
        saveLocalFolders(remaining);
        await deleteVvipFolderFromFirestore(folderId);
        showToast('Folder berhasil dihapus.', 'info');
      } catch {
        showToast('Gagal menghapus folder.', 'error');
      } finally {
        setLoadingText(null);
      }
    });
  };

  const openEditorForFolder = (folderId: string, fromView: ViewName = 'home') => {
    if (freeFolders.some((f) => f.id === folderId)) {
      showToast('Soal pada Latihan Soal Free tidak dapat diedit.', 'error');
      return;
    }
    runWithAdminAuth(() => {
      setActiveFolderId(folderId);
      setEditorFolderId(folderId);
      setEditorReturnView(fromView);
      setCurrentView('editor');
    });
  };

  const handleSaveEditorChanges = async (updatedSections: JftFolder['sections']) => {
    if (!editorFolder) return;
    setLoadingText('Menyimpan soal & menyinkronkan ke semua perangkat...');
    try {
      const updatedFolder: JftFolder = {
        ...editorFolder,
        sections: JSON.parse(JSON.stringify(updatedSections)),
        updatedAt: Date.now(),
      };
      const updatedList = vvipFolders.map((f) =>
        f.id === updatedFolder.id ? updatedFolder : f
      );
      setVvipFolders(updatedList);
      saveLocalFolders(updatedList);
      await saveVvipFolderToFirestore(updatedFolder);
      showToast('Semua perubahan soal berhasil disimpan!', 'success');

      const maxIdx = Math.max(0, (updatedFolder.sections[currentSection] || []).length - 1);
      if (currentIndex > maxIdx) {
        setCurrentIndex(maxIdx);
      }
      setCurrentView(editorReturnView === 'start' ? 'start' : 'exam');
    } catch {
      showToast('Gagal menyimpan perubahan soal.', 'error');
    } finally {
      setLoadingText(null);
    }
  };

  // Scoring & Results computation
  const finishAllAndShowScore = useCallback(() => {
    if (!activeFolder) return;

    const secStats: Record<number, SectionStat> = {
      1: { name: 'Moji & Goi', correct: 0, total: 0, pct: 0 },
      2: { name: 'Kaiwa & Hyogen', correct: 0, total: 0, pct: 0 },
      3: { name: 'Chokai', correct: 0, total: 0, pct: 0 },
      4: { name: 'Dokkai', correct: 0, total: 0, pct: 0 },
    };

    let totalCorrect = 0;
    let totalQuestions = 0;
    const reviewItems: ReviewItem[] = [];
    const letters = ['A', 'B', 'C', 'D'];

    [1, 2, 3, 4].forEach((sec) => {
      const qList = activeFolder.sections?.[sec] || [];
      qList.forEach((q, idx) => {
        const userAns = answers[sec]?.[idx] || {};

        secStats[sec].total++;
        totalQuestions++;
        const correct1 = q.correctIndex ?? 0;
        const isSub1Correct = userAns.sub1 === correct1;
        if (isSub1Correct) {
          secStats[sec].correct++;
          totalCorrect++;
        }

        reviewItems.push({
          sec,
          num: idx + 1,
          subLabel: q.hasSecondSubQ ? ' (Pertanyaan 1)' : '',
          text: q.text || '',
          image: q.image || '',
          options: q.options || [],
          optionType: q.optionType || 'text',
          userChoice: userAns.sub1,
          correctChoice: correct1,
          isCorrect: isSub1Correct,
          meaning: q.meaning || q.translations?.Indonesian || '',
          explanation: q.explanation || '',
          letters,
        });

        if ((sec === 3 || sec === 4) && q.hasSecondSubQ) {
          secStats[sec].total++;
          totalQuestions++;
          const correct2 = q.subQ2CorrectIndex ?? 0;
          const isSub2Correct = userAns.sub2 === correct2;
          if (isSub2Correct) {
            secStats[sec].correct++;
            totalCorrect++;
          }
          reviewItems.push({
            sec,
            num: idx + 1,
            subLabel: ' (Pertanyaan 2)',
            text: q.subQ2Text || '',
            image: '',
            options: q.subQ2Options || [],
            optionType: q.subQ2OptionType || 'text',
            userChoice: userAns.sub2,
            correctChoice: correct2,
            isCorrect: isSub2Correct,
            meaning: q.subQ2Meaning || '',
            explanation: q.subQ2Explanation || '',
            letters,
          });
        }
      });

      secStats[sec].pct =
        secStats[sec].total > 0
          ? Math.round((secStats[sec].correct / secStats[sec].total) * 100)
          : 0;
    });

    const totalWrong = totalQuestions - totalCorrect;
    const scaledScore =
      totalQuestions > 0 ? Math.round(10 + (totalCorrect / totalQuestions) * 240) : 10;

    const elapsedSec = Math.max(1, 3600 - timerSeconds);
    const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
    const secs = String(elapsedSec % 60).padStart(2, '0');

    let assessmentLevel = 'Below A1';
    if (scaledScore >= 200) assessmentLevel = 'A2.2(A2)';
    else if (scaledScore >= 175) assessmentLevel = 'A2.1';
    else if (scaledScore >= 145) assessmentLevel = 'A1';

    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const regNumber = '26' + String(Math.floor(1000000000000 + Math.random() * 9000000000000));

    setLastResultSummary({
      scaledScore,
      assessmentLevel,
      totalCorrect,
      totalWrong,
      totalQuestions,
      timeSpentFormatted: `${mins}:${secs}`,
      secStats,
      reviewItems,
      regNumber,
      testDate: `${yyyy}/${mm}/${dd}`,
    });

    setCurrentView('result');
  }, [activeFolder, answers, timerSeconds]);

  // Exam countdown timer
  useEffect(() => {
    if (currentView !== 'exam') return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [currentView]);

  useEffect(() => {
    if (currentView === 'exam' && timerSeconds <= 0) {
      showToast('Waktu ujian telah habis! Menampilkan hasil akhir...', 'info');
      finishAllAndShowScore();
    }
  }, [currentView, timerSeconds, finishAllAndShowScore, showToast]);

  const isQuestionAnswered = useCallback(
    (sec: number, idx: number) => {
      const q = activeFolder?.sections?.[sec]?.[idx];
      if (!q) return false;
      const ans = answers[sec]?.[idx];
      if (!ans) return false;
      if (sec === 3 && q.hasSecondSubQ) {
        return ans.sub1 !== undefined && ans.sub2 !== undefined;
      }
      return ans.sub1 !== undefined;
    },
    [activeFolder, answers]
  );

  const handleStartExam = () => {
    if (!activeFolder) return;
    const trimmedName = candidateName.trim();
    if (!isCurrentFolderFree) {
      if (!trimmedName) {
        showToast('Harap isi Nama Kandidat terlebih dahulu sebelum memulai tes.', 'error');
        return;
      }
      if (!capturedPhoto) {
        showToast(
          'Anda belum mengambil foto! Klik tombol "Ambil Foto" terlebih dahulu sebelum Start Test.',
          'error'
        );
        return;
      }
    }

    setCandidateName(trimmedName || 'Candidate');
    setExamPhoto(capturedPhoto || '');
    setCapturedPhoto(''); // One-time capture per exam
    let firstSection = 1;
    for (const s of [1, 2, 3, 4]) {
      if ((activeFolder.sections?.[s] || []).length > 0) {
        firstSection = s;
        break;
      }
    }
    setCurrentSection(firstSection);
    setCurrentIndex(0);
    setAnswers({ 1: {}, 2: {}, 3: {}, 4: {} });
    setFlags({ 1: {}, 2: {}, 3: {}, 4: {} });
    setAudioPlayCounts({});
    setTimerSeconds(3600);
    setCurrentView('exam');
  };

  const handleSelectAnswer = (subNum: 1 | 2, optionIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentSection]: {
        ...(prev[currentSection] || {}),
        [currentIndex]: {
          ...(prev[currentSection]?.[currentIndex] || {}),
          ...(subNum === 1 ? { sub1: optionIdx } : { sub2: optionIdx }),
        },
      },
    }));
  };

  const handleToggleFlag = () => {
    setFlags((prev) => ({
      ...prev,
      [currentSection]: {
        ...(prev[currentSection] || {}),
        [currentIndex]: !prev[currentSection]?.[currentIndex],
      },
    }));
  };

  const handlePrevQuestion = () => {
    if (currentSection === 3 || currentIndex === 0) return;
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handlePromptFinishSection = () => {
    const totalInSec = (activeFolder?.sections?.[currentSection] || []).length;
    if (
      currentSection === 3 &&
      totalInSec > 0 &&
      !isQuestionAnswered(currentSection, currentIndex)
    ) {
      showToast(
        'Pada sesi Chokai, wajib menjawab soal ini terlebih dahulu sebelum menyelesaikan sesi.',
        'error'
      );
      return;
    }
    setShowNextSectionModal(true);
  };

  const handleNextQuestion = () => {
    const totalInSec = (activeFolder?.sections?.[currentSection] || []).length;
    if (
      currentSection === 3 &&
      totalInSec > 0 &&
      !isQuestionAnswered(currentSection, currentIndex)
    ) {
      showToast(
        'Pada sesi Chokai, wajib menjawab soal ini terlebih dahulu sebelum menekan Next.',
        'error'
      );
      return;
    }
    if (currentIndex + 1 < totalInSec) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handlePromptFinishSection();
    }
  };

  const handleConfirmAdvanceSection = () => {
    setShowNextSectionModal(false);
    if (!activeFolder) return;
    let nextSec = currentSection + 1;
    while (nextSec <= 4 && (activeFolder.sections?.[nextSec] || []).length === 0) {
      nextSec++;
    }
    if (nextSec <= 4) {
      setCurrentSection(nextSec);
      setCurrentIndex(0);
    } else {
      finishAllAndShowScore();
    }
  };

  // VVIP Account handlers
  const handleVvipLoginSuccess = (account: VvipAccount, enterVvip = true) => {
    const updatedAcc = { ...account, online: true, lastSeen: Date.now() };
    setLoggedInVvipAccount(updatedAcc);
    saveVvipSession(updatedAcc);
    updateVvipPresence(updatedAcc.email, true);
    if (updatedAcc.fullName) {
      setCandidateName(updatedAcc.fullName);
    }
    if (enterVvip) {
      setHomeCategoryView('vvip');
    }
  };

  const handleLogoutVvip = async () => {
    if (loggedInVvipAccount) {
      await updateVvipPresence(loggedInVvipAccount.email, false);
    }
    setLoggedInVvipAccount(null);
    saveVvipSession(null);
    if (homeCategoryView === 'vvip' && !isAdmin) {
      setHomeCategoryView('root');
    }
    setShowProfileModal(false);
    showToast('Anda telah logout. Masukkan ID JP dan Email untuk login kembali.', 'info');
  };

  const handleDeleteCurrentAccount = async () => {
    if (!loggedInVvipAccount) return;
    const email = loggedInVvipAccount.email;
    await deleteVvipAccountByEmail(email);
    setVvipAccounts((prev) => prev.filter((a) => a.email.toLowerCase() !== email.toLowerCase()));
    setLoggedInVvipAccount(null);
    saveVvipSession(null);
    if (homeCategoryView === 'vvip' && !isAdmin) {
      setHomeCategoryView('root');
    }
    setShowProfileModal(false);
    showToast('Akun Anda telah dihapus permanen.', 'info');
  };

  const pendingAdminCount = vvipAccounts.filter((a) => a.status === 'pending').length;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Loading Overlay */}
      {loadingText && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 flex flex-col items-center shadow-xl">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#58852C] mb-3" />
            <p className="text-sm font-semibold text-gray-700">{loadingText}</p>
          </div>
        </div>
      )}

      {/* Toast Container */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => {
          const bg =
            t.type === 'error'
              ? 'bg-red-600'
              : t.type === 'success'
              ? 'bg-[#58852C]'
              : 'bg-gray-900';
          return (
            <div
              key={t.id}
              className={`${bg} text-white text-xs sm:text-sm font-medium px-4 py-3 rounded shadow-lg pointer-events-auto transition`}
            >
              {t.message}
            </div>
          );
        })}
      </div>

      {/* Views */}
      {currentView === 'home' && (
        <HomeView
          homeLang={homeLang}
          onChangeLang={setHomeLang}
          homeCategoryView={homeCategoryView}
          onSetCategoryView={handleSetCategoryView}
          homeFolderViewMode={homeFolderViewMode}
          onSetFolderViewMode={setHomeFolderViewMode}
          vvipFolders={vvipFolders}
          freeFolders={freeFolders}
          isAdmin={isAdmin}
          loggedInVvipAccount={loggedInVvipAccount}
          pendingAdminCount={pendingAdminCount}
          onOpenProfileModal={() => setShowProfileModal(true)}
          onOpenAdminSettings={() => runWithAdminAuth(() => setShowAdminHubModal(true))}
          onOpenCreateFolder={() => runWithAdminAuth(() => setShowCreateFolderModal(true))}
          onSelectFolder={handleSelectFolder}
          onOpenEditorForFolder={(id) => openEditorForFolder(id, 'home')}
          onToggleArchiveFolder={handleToggleArchiveFolder}
          onDeleteFolder={handleDeleteFolder}
        />
      )}

      {currentView === 'start' && activeFolder && (
        <StartView
          folder={activeFolder}
          isFree={isCurrentFolderFree}
          isAdmin={isAdmin}
          candidateName={candidateName}
          onChangeCandidateName={setCandidateName}
          capturedPhoto={capturedPhoto}
          onOpenCamera={() => setShowLiveCameraModal(true)}
          onEditFolder={() => openEditorForFolder(activeFolder.id, 'start')}
          onBackHome={() => setCurrentView('home')}
          onStartExam={handleStartExam}
        />
      )}

      {currentView === 'exam' && activeFolder && (
        <ExamView
          folder={activeFolder}
          isFree={isCurrentFolderFree}
          candidateName={candidateName}
          currentSection={currentSection}
          currentIndex={currentIndex}
          timerSeconds={timerSeconds}
          answers={answers}
          flags={flags}
          audioPlayCounts={audioPlayCounts}
          onSelectAnswer={handleSelectAnswer}
          onToggleFlag={handleToggleFlag}
          onJumpToQuestion={setCurrentIndex}
          onPrevQuestion={handlePrevQuestion}
          onNextQuestion={handleNextQuestion}
          onPromptFinishSection={handlePromptFinishSection}
          onOpenLanguageModal={(slot) => setLangModalState({ open: true, slot })}
          onOpenOverviewGrid={() => setShowOverviewGridModal(true)}
          onOpenEditor={() => openEditorForFolder(activeFolder.id, 'exam')}
          onIncrementAudioPlay={(audioKey) =>
            setAudioPlayCounts((prev) => ({
              ...prev,
              [audioKey]: (prev[audioKey] || 0) + 1,
            }))
          }
          onToast={showToast}
        />
      )}

      {currentView === 'editor' && editorFolder && (
        <EditorView
          folder={editorFolder}
          adminEmail={adminEmail}
          onExit={() => setCurrentView(editorReturnView)}
          onSaveToCloud={handleSaveEditorChanges}
          onOpenCropper={(src, onApply) => setCropperState({ open: true, src, onApply })}
          onToast={showToast}
          onLoading={setLoadingText}
        />
      )}

      {currentView === 'result' && lastResultSummary && activeFolder && (
        <ResultView
          candidateName={candidateName}
          folderTitle={activeFolder.title}
          isFree={isCurrentFolderFree}
          summary={lastResultSummary}
          onBackHome={() => setCurrentView('home')}
          onOpenCertificate={() => {
            if (isCurrentFolderFree) {
              showToast('Hanya fitur VVIP yang bisa download sertifikat.', 'error');
              return;
            }
            setCurrentView('certificate');
          }}
          onRestartExam={() => {
            setCapturedPhoto('');
            setCurrentView('start');
            showToast(
              'Untuk mengerjakan soal lagi, silakan isi nama dan ambil foto kamera ulang.',
              'info'
            );
          }}
        />
      )}

      {currentView === 'certificate' && lastResultSummary && (
        <CertificateView
          candidateName={candidateName}
          examPhoto={examPhoto}
          account={loggedInVvipAccount}
          summary={lastResultSummary}
          onBackToResult={() => setCurrentView('result')}
          onToast={showToast}
        />
      )}

      {/* Modals */}
      <CreateFolderModal
        isOpen={showCreateFolderModal}
        onClose={() => setShowCreateFolderModal(false)}
        onConfirm={handleCreateFolderConfirm}
      />

      <NextSectionModal
        isOpen={showNextSectionModal}
        currentSection={currentSection}
        onClose={() => setShowNextSectionModal(false)}
        onConfirm={handleConfirmAdvanceSection}
      />

      <YourLanguageModal
        isOpen={langModalState.open}
        currentSection={currentSection}
        questionIndex={currentIndex}
        langSlotNum={langModalState.slot}
        question={activeFolder?.sections?.[currentSection]?.[currentIndex]}
        onClose={() => setLangModalState((prev) => ({ ...prev, open: false }))}
      />

      <ImageCropModal
        isOpen={cropperState.open}
        imageSrc={cropperState.src}
        onClose={() => setCropperState({ open: false, src: null, onApply: null })}
        onApply={(dataUrl) => {
          if (cropperState.onApply) cropperState.onApply(dataUrl);
        }}
      />

      <OverviewGridModal
        isOpen={showOverviewGridModal}
        currentSection={currentSection}
        currentIndex={currentIndex}
        questions={activeFolder?.sections?.[currentSection] || []}
        isAnsweredFn={isQuestionAnswered}
        onClose={() => setShowOverviewGridModal(false)}
        onSelectQuestion={setCurrentIndex}
        onToast={showToast}
      />

      <AdminVerifyModal
        isOpen={showAdminVerifyModal}
        onCancel={() => {
          adminActionRef.current = null;
          setShowAdminVerifyModal(false);
        }}
        onSignInGoogle={handleGoogleAdminSignIn}
      />

      <AdminHubModal
        isOpen={showAdminHubModal}
        vvipAccounts={vvipAccounts}
        vvipFolders={vvipFolders}
        onClose={() => setShowAdminHubModal(false)}
        onAdminLogout={handleAdminLogout}
        onApproveEmail={async (email) => {
          await adminSetVvipAccountStatus(email, 'approved');
          showToast(`Email ${email} berhasil dikonfirmasi (ACC)!`, 'success');
        }}
        onRejectEmail={async (email) => {
          await adminSetVvipAccountStatus(email, 'rejected');
          showToast(`Email ${email} ditolak (harus daftar ulang).`, 'info');
        }}
        onDeleteAccount={async (email) => {
          await deleteVvipAccountByEmail(email);
          if (loggedInVvipAccount?.email.toLowerCase() === email.toLowerCase()) {
            setLoggedInVvipAccount(null);
            saveVvipSession(null);
          }
          showToast(`Akun ${email} berhasil dihapus dari database.`, 'info');
        }}
        onOpenVvipFoldersPage={() => setHomeCategoryView('vvip')}
        onEditFolder={(folderId) => openEditorForFolder(folderId, 'home')}
        onToast={showToast}
      />

      <VvipAuthModal
        isOpen={vvipAuthState.open}
        initialStep={vvipAuthState.step}
        existingAccounts={vvipAccounts}
        onClose={() => setVvipAuthState((prev) => ({ ...prev, open: false }))}
        onLoginSuccess={handleVvipLoginSuccess}
        onAccountCreated={(acc) => {
          setVvipAccounts((prev) => {
            const idx = prev.findIndex((a) => a.email.toLowerCase() === acc.email.toLowerCase());
            if (idx >= 0) {
              const copy = [...prev];
              copy[idx] = acc;
              return copy;
            }
            return [acc, ...prev];
          });
        }}
        onAccountDeleted={(email) => {
          setVvipAccounts((prev) =>
            prev.filter((a) => a.email.toLowerCase() !== email.toLowerCase())
          );
          if (loggedInVvipAccount?.email.toLowerCase() === email.toLowerCase()) {
            setLoggedInVvipAccount(null);
            saveVvipSession(null);
          }
        }}
        onToast={showToast}
      />

      <UserProfileModal
        isOpen={showProfileModal}
        account={loggedInVvipAccount}
        onClose={() => setShowProfileModal(false)}
        onOpenVvipLogin={() => setVvipAuthState({ open: true, step: 'login' })}
        onLogout={handleLogoutVvip}
        onDeleteAccount={handleDeleteCurrentAccount}
      />

      <LiveCameraModal
        isOpen={showLiveCameraModal}
        onClose={() => setShowLiveCameraModal(false)}
        onCapture={setCapturedPhoto}
        onToast={showToast}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
