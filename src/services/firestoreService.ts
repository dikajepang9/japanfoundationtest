import {
  collection,
  deleteDoc,
  doc,
  enableNetwork,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  setDoc,
  updateDoc,
  Unsubscribe,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  isFirestoreOfflineError,
  OperationType,
  sha256Hex,
} from '../firebase';
import { JftFolder, QuestionItem, VvipAccount } from '../types/jft';
import { createDefaultFolderData } from '../data/i18n';

async function withOfflineRetry<T>(op: () => Promise<T>): Promise<T> {
  try {
    return await op();
  } catch (err) {
    if (isFirestoreOfflineError(err)) {
      await enableNetwork(db).catch(() => {});
      return await op();
    }
    throw err;
  }
}

const LOCAL_FOLDERS_KEY = 'jft_cbt_local_folders_v1';
const LOCAL_ACCOUNTS_KEY = 'jft_cbt_vvip_accounts_v1';
const LOCAL_SESSION_KEY = 'jft_cbt_vvip_session_v1';

export function loadLocalFolders(): JftFolder[] {
  try {
    const raw = localStorage.getItem(LOCAL_FOLDERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return [createDefaultFolderData('Jitensha')];
}

export function saveLocalFolders(folders: JftFolder[]): void {
  try {
    localStorage.setItem(LOCAL_FOLDERS_KEY, JSON.stringify(folders));
  } catch {
    // ignore quota errors
  }
}

export function loadLocalVvipAccounts(): VvipAccount[] {
  try {
    const raw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveLocalVvipAccounts(accounts: VvipAccount[]): void {
  try {
    localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // ignore
  }
}

export function loadSavedVvipSession(): { email: string; jpId: string } | null {
  try {
    const raw = localStorage.getItem(LOCAL_SESSION_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.email && parsed.jpId) {
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

export function saveVvipSession(account: VvipAccount | null): void {
  try {
    if (account && account.email && account.jpId) {
      localStorage.setItem(
        LOCAL_SESSION_KEY,
        JSON.stringify({ email: account.email, jpId: account.jpId })
      );
    } else {
      localStorage.removeItem(LOCAL_SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

function upsertLocalAccount(acc: VvipAccount): void {
  const list = loadLocalVvipAccounts();
  const idx = list.findIndex((a) => a.email.toLowerCase() === acc.email.toLowerCase());
  if (idx >= 0) {
    list[idx] = acc;
  } else {
    list.push(acc);
  }
  saveLocalVvipAccounts(list);
}

function removeLocalAccount(email: string): void {
  const lower = email.trim().toLowerCase();
  const list = loadLocalVvipAccounts().filter((a) => a.email.toLowerCase() !== lower);
  saveLocalVvipAccounts(list);
}

export type RegisterEmailResult =
  | { outcome: 'registered'; account: VvipAccount }
  | { outcome: 're_registered'; account: VvipAccount }
  | { outcome: 'already_pending'; account: VvipAccount }
  | { outcome: 'approved_ready'; account: VvipAccount }
  | { outcome: 'already_registered'; account: VvipAccount };

function findLocalAccount(email: string): VvipAccount | null {
  const lower = email.trim().toLowerCase();
  return loadLocalVvipAccounts().find((a) => a.email.toLowerCase() === lower) || null;
}

export async function registerPendingEmail(rawEmail: string): Promise<RegisterEmailResult> {
  const email = rawEmail.trim().toLowerCase();
  const accountId = await sha256Hex(email);
  const path = `vvip_accounts/${accountId}`;
  const ref = doc(db, 'vvip_accounts', accountId);

  let existing: VvipAccount | null = null;
  let isOffline = false;
  try {
    const snap = await withOfflineRetry(() => getDoc(ref));
    if (snap.exists()) {
      existing = snap.data() as VvipAccount;
    }
  } catch (err) {
    if (isFirestoreOfflineError(err)) {
      isOffline = true;
      existing = findLocalAccount(email);
    } else {
      handleFirestoreError(err, OperationType.GET, path);
    }
  }

  if (existing) {
    upsertLocalAccount(existing);
    if (existing.status === 'approved' && existing.jpId) {
      return { outcome: 'already_registered', account: existing };
    }
    if (existing.status === 'approved' && !existing.jpId) {
      return { outcome: 'approved_ready', account: existing };
    }
    if (existing.status === 'pending') {
      return { outcome: 'already_pending', account: existing };
    }
    if (existing.status === 'rejected') {
      const now = Date.now();
      const updated: VvipAccount = {
        ...existing,
        status: 'pending',
        registeredAt: now,
        lastSeen: now,
      };
      if (!isOffline) {
        try {
          await withOfflineRetry(() =>
            updateDoc(ref, {
              status: 'pending',
              registeredAt: now,
              lastSeen: now,
            })
          );
        } catch (err) {
          if (!isFirestoreOfflineError(err)) {
            handleFirestoreError(err, OperationType.UPDATE, path);
          }
        }
      }
      upsertLocalAccount(updated);
      return { outcome: 're_registered', account: updated };
    }
  }

  const now = Date.now();
  const newAccount: VvipAccount = {
    id: accountId,
    email,
    status: 'pending',
    jpId: '',
    fullName: '',
    country: '',
    dob: '',
    gender: '',
    address: '',
    registeredAt: now,
    online: false,
    lastSeen: now,
  };

  if (!isOffline) {
    try {
      await withOfflineRetry(() => setDoc(ref, newAccount));
    } catch (err) {
      if (!isFirestoreOfflineError(err)) {
        handleFirestoreError(err, OperationType.CREATE, path);
      }
    }
  }

  upsertLocalAccount(newAccount);
  return { outcome: 'registered', account: newAccount };
}

export async function getVvipAccountByEmail(rawEmail: string): Promise<VvipAccount | null> {
  const email = rawEmail.trim().toLowerCase();
  if (!email) return null;
  const accountId = await sha256Hex(email);
  const path = `vvip_accounts/${accountId}`;
  const ref = doc(db, 'vvip_accounts', accountId);

  try {
    const snap = await withOfflineRetry(() => getDoc(ref));
    if (snap.exists()) {
      const acc = snap.data() as VvipAccount;
      upsertLocalAccount(acc);
      return acc;
    }
    return null;
  } catch (err) {
    if (isFirestoreOfflineError(err)) {
      return findLocalAccount(email);
    }
    handleFirestoreError(err, OperationType.GET, path);
  }
}

export function watchSingleVvipAccount(
  rawEmail: string,
  onChange: (account: VvipAccount | null) => void,
  onError?: (err: unknown) => void
): () => void {
  let active = true;
  let unsub: Unsubscribe | null = null;

  sha256Hex(rawEmail.trim().toLowerCase()).then((accountId) => {
    if (!active) return;
    const path = `vvip_accounts/${accountId}`;
    const ref = doc(db, 'vvip_accounts', accountId);
    unsub = onSnapshot(
      ref,
      (snap) => {
        if (!active) return;
        if (snap.exists()) {
          const acc = snap.data() as VvipAccount;
          upsertLocalAccount(acc);
          onChange(acc);
        } else {
          onChange(null);
        }
      },
      (error) => {
        if (isFirestoreOfflineError(error)) {
          return;
        }
        if (onError) {
          onError(error);
        } else {
          handleFirestoreError(error, OperationType.GET, path);
        }
      }
    );
  });

  return () => {
    active = false;
    if (unsub) unsub();
  };
}

export async function completeVvipAccountIdentity(
  rawEmail: string,
  payload: {
    jpId: string;
    fullName: string;
    country: string;
    gender: string;
    dob: string;
    address: string;
  }
): Promise<VvipAccount> {
  const email = rawEmail.trim().toLowerCase();
  const accountId = await sha256Hex(email);
  const path = `vvip_accounts/${accountId}`;
  const ref = doc(db, 'vvip_accounts', accountId);
  const now = Date.now();

  let existing: VvipAccount | null = null;
  try {
    const snap = await withOfflineRetry(() => getDoc(ref));
    if (snap.exists()) existing = snap.data() as VvipAccount;
  } catch (err) {
    if (isFirestoreOfflineError(err)) {
      existing = findLocalAccount(email);
    } else {
      handleFirestoreError(err, OperationType.GET, path);
    }
  }

  if (!existing || existing.status !== 'approved') {
    throw new Error('Email belum dikonfirmasi oleh admin.');
  }
  if (existing.jpId) {
    throw new Error('Akun anda telah terdaftar. Hapus akun pada fitur login jika ingin mendaftar ulang.');
  }

  const updateFields = {
    jpId: payload.jpId,
    fullName: payload.fullName.slice(0, 150),
    country: payload.country.slice(0, 100),
    gender: payload.gender.slice(0, 30),
    dob: payload.dob.slice(0, 20),
    address: payload.address.slice(0, 400),
    online: true,
    lastSeen: now,
  };

  try {
    await withOfflineRetry(() => updateDoc(ref, updateFields));
  } catch (err) {
    if (!isFirestoreOfflineError(err)) {
      handleFirestoreError(err, OperationType.UPDATE, path);
    }
  }

  const updated: VvipAccount = { ...existing, ...updateFields };
  upsertLocalAccount(updated);
  return updated;
}

export async function updateVvipPresence(
  rawEmail: string,
  online: boolean
): Promise<void> {
  const email = rawEmail.trim().toLowerCase();
  if (!email) return;
  const accountId = await sha256Hex(email);
  const ref = doc(db, 'vvip_accounts', accountId);
  const lastSeen = Date.now();

  try {
    await updateDoc(ref, { online, lastSeen });
  } catch {
    // Presence updates may fail silently if account was deleted or network dropped
  }
}

export async function deleteVvipAccountByEmail(rawEmail: string): Promise<boolean> {
  const email = rawEmail.trim().toLowerCase();
  const accountId = await sha256Hex(email);
  const path = `vvip_accounts/${accountId}`;
  const ref = doc(db, 'vvip_accounts', accountId);

  try {
    const snap = await withOfflineRetry(() => getDoc(ref));
    if (!snap.exists()) {
      removeLocalAccount(email);
      return false;
    }
    await withOfflineRetry(() => deleteDoc(ref));
    removeLocalAccount(email);
    return true;
  } catch (err) {
    if (isFirestoreOfflineError(err)) {
      const existedLocally = Boolean(findLocalAccount(email));
      removeLocalAccount(email);
      return existedLocally;
    }
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export function subscribeAllVvipAccounts(
  onData: (accounts: VvipAccount[]) => void
): Unsubscribe {
  const path = 'vvip_accounts';
  const q = query(collection(db, 'vvip_accounts'), limit(200));
  return onSnapshot(
    q,
    (snapshot) => {
      const list: VvipAccount[] = [];
      snapshot.forEach((d) => {
        list.push(d.data() as VvipAccount);
      });
      list.sort((a, b) => (b.registeredAt || 0) - (a.registeredAt || 0));
      saveLocalVvipAccounts(list);
      onData(list);
    },
    (error) => {
      if (isFirestoreOfflineError(error)) {
        onData(loadLocalVvipAccounts());
        return;
      }
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function adminSetVvipAccountStatus(
  rawEmail: string,
  status: 'approved' | 'rejected'
): Promise<void> {
  const email = rawEmail.trim().toLowerCase();
  const accountId = await sha256Hex(email);
  const path = `vvip_accounts/${accountId}`;
  const ref = doc(db, 'vvip_accounts', accountId);

  const patch: Record<string, unknown> = {
    status,
    lastSeen: Date.now(),
  };
  if (status === 'approved') {
    patch.approvedAt = Date.now();
  }

  try {
    await withOfflineRetry(() => updateDoc(ref, patch));
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// ==================== FOLDERS & QUESTIONS ====================

export async function fetchAllVvipFolders(): Promise<JftFolder[]> {
  const path = 'jft_folders';
  try {
    const q = query(collection(db, 'jft_folders'), limit(50));
    const snapshot = await withOfflineRetry(() => getDocs(q));

    if (snapshot.empty) {
      return loadLocalFolders();
    }

    const loaded: JftFolder[] = [];
    for (const d of snapshot.docs) {
      const meta = d.data();
      const folderObj: JftFolder = {
        id: d.id,
        title: meta.title || 'Folder Latihan',
        archived: Boolean(meta.archived),
        category: 'vvip',
        isFree: false,
        updatedAt: meta.updatedAt || Date.now(),
        sections: { 1: [], 2: [], 3: [], 4: [] },
      };

      const qCol = query(collection(db, 'jft_folders', d.id, 'questions'), limit(300));
      const qSnap = await getDocs(qCol);
      const rawQuestions: QuestionItem[] = [];
      qSnap.forEach((qd) => rawQuestions.push(qd.data() as QuestionItem));
      rawQuestions.sort((a, b) => (a.orderIndex || 0) - (b.orderIndex || 0));

      for (const qItem of rawQuestions) {
        const sec = qItem.section || 1;
        if (qItem.audioChunkCount && qItem.audioChunkCount > 0) {
          const chunkCol = query(
            collection(db, 'jft_folders', d.id, 'questions', qItem.id, 'audio_chunks'),
            limit(50)
          );
          const chunkSnap = await getDocs(chunkCol);
          const chunks: { index: number; data: string }[] = [];
          chunkSnap.forEach((cd) => chunks.push(cd.data() as { index: number; data: string }));
          chunks.sort((a, b) => a.index - b.index);
          qItem.audio = chunks.map((c) => c.data).join('');
        }
        if (folderObj.sections[sec]) {
          folderObj.sections[sec].push(qItem);
        }
      }

      loaded.push(folderObj);
    }

    if (loaded.length > 0) {
      saveLocalFolders(loaded);
      return loaded;
    }
    return loadLocalFolders();
  } catch (err) {
    if (isFirestoreOfflineError(err)) {
      return loadLocalFolders();
    }
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveVvipFolderToFirestore(folderObj: JftFolder): Promise<void> {
  const folderPath = `jft_folders/${folderObj.id}`;
  const folderRef = doc(db, 'jft_folders', folderObj.id);

  try {
    await setDoc(folderRef, {
      title: folderObj.title.slice(0, 150),
      archived: Boolean(folderObj.archived),
      updatedAt: Date.now(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, folderPath);
  }

  const qColRef = collection(db, 'jft_folders', folderObj.id, 'questions');
  let existingSnap;
  try {
    existingSnap = await getDocs(query(qColRef, limit(300)));
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, `${folderPath}/questions`);
  }

  const validIds = new Set<string>();

  for (const sec of [1, 2, 3, 4] as const) {
    const list = folderObj.sections[sec] || [];
    for (let idx = 0; idx < list.length; idx++) {
      const q = { ...list[idx] };
      const qId = q.id || `q_${sec}_${idx}_${Date.now()}`;
      q.id = qId;
      q.section = sec;
      q.orderIndex = idx;
      validIds.add(qId);

      const fullAudio = q.audio || '';
      let chunksToSave: string[] = [];
      if (fullAudio.length > 650000) {
        const chunkSize = 650000;
        const totalChunks = Math.ceil(fullAudio.length / chunkSize);
        q.audio = '';
        q.audioChunkCount = totalChunks;
        for (let cIdx = 0; cIdx < totalChunks; cIdx++) {
          chunksToSave.push(fullAudio.slice(cIdx * chunkSize, (cIdx + 1) * chunkSize));
        }
      } else {
        q.audioChunkCount = 0;
      }

      const qPath = `${folderPath}/questions/${qId}`;
      const qDocRef = doc(db, 'jft_folders', folderObj.id, 'questions', qId);
      try {
        await setDoc(qDocRef, q);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, qPath);
      }

      for (let cIdx = 0; cIdx < chunksToSave.length; cIdx++) {
        const chunkPath = `${qPath}/audio_chunks/chunk_${cIdx}`;
        const chunkRef = doc(
          db,
          'jft_folders',
          folderObj.id,
          'questions',
          qId,
          'audio_chunks',
          `chunk_${cIdx}`
        );
        try {
          await setDoc(chunkRef, { index: cIdx, data: chunksToSave[cIdx] });
        } catch (err) {
          handleFirestoreError(err, OperationType.WRITE, chunkPath);
        }
      }
    }
  }

  for (const oldDoc of existingSnap.docs) {
    if (!validIds.has(oldDoc.id)) {
      try {
        await deleteDoc(oldDoc.ref);
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `${folderPath}/questions/${oldDoc.id}`);
      }
    }
  }
}

export async function deleteVvipFolderFromFirestore(folderId: string): Promise<void> {
  const folderPath = `jft_folders/${folderId}`;
  try {
    const qSnap = await getDocs(
      query(collection(db, 'jft_folders', folderId, 'questions'), limit(300))
    );
    for (const qd of qSnap.docs) {
      await deleteDoc(qd.ref);
    }
    await deleteDoc(doc(db, 'jft_folders', folderId));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, folderPath);
  }
}
