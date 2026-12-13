import React from 'react';
import { HOME_I18N } from '../data/i18n';
import {
  HomeCategoryView,
  HomeFolderViewMode,
  HomeLanguageCode,
  JftFolder,
  VvipAccount,
} from '../types/jft';

interface HomeViewProps {
  homeLang: HomeLanguageCode;
  onChangeLang: (lang: HomeLanguageCode) => void;
  homeCategoryView: HomeCategoryView;
  onSetCategoryView: (cat: HomeCategoryView) => void;
  homeFolderViewMode: HomeFolderViewMode;
  onSetFolderViewMode: (mode: HomeFolderViewMode) => void;
  vvipFolders: JftFolder[];
  freeFolders: JftFolder[];
  isAdmin: boolean;
  loggedInVvipAccount: VvipAccount | null;
  pendingAdminCount: number;
  onOpenProfileModal: () => void;
  onOpenAdminSettings: () => void;
  onOpenCreateFolder: () => void;
  onSelectFolder: (folderId: string) => void;
  onOpenEditorForFolder: (folderId: string) => void;
  onToggleArchiveFolder: (folderId: string, e: React.MouseEvent) => void;
  onDeleteFolder: (folderId: string, e: React.MouseEvent) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  homeLang,
  onChangeLang,
  homeCategoryView,
  onSetCategoryView,
  homeFolderViewMode,
  onSetFolderViewMode,
  vvipFolders,
  freeFolders,
  isAdmin,
  loggedInVvipAccount,
  pendingAdminCount,
  onOpenProfileModal,
  onOpenAdminSettings,
  onOpenCreateFolder,
  onSelectFolder,
  onOpenEditorForFolder,
  onToggleArchiveFolder,
  onDeleteFolder,
}) => {
  const t = HOME_I18N[homeLang] || HOME_I18N.ja;
  const activeVvipCount = vvipFolders.filter((f) => !f.archived).length;

  const visibleVvipFolders = vvipFolders.filter((f) => {
    if (!isAdmin) return !f.archived;
    return homeFolderViewMode === 'archived' ? !!f.archived : !f.archived;
  });

  const heading =
    homeCategoryView === 'root'
      ? t.heading
      : homeCategoryView === 'vvip'
      ? t.vvipTitle
      : t.freeTitle;
  const subheading =
    homeCategoryView === 'root'
      ? t.subheading
      : homeCategoryView === 'vvip'
      ? t.vvipDesc
      : t.freeDesc;

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-b from-white via-purple-50/40 to-white min-h-screen">
      {/* Top Bar */}
      <header className="bg-white border-b-2 border-purple-200 text-gray-900 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-sm sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 430 92"
            className="h-10 sm:h-12 w-auto select-none"
            aria-label="JAPAN FOUNDATION 国際交流基金 JFT Basic"
          >
            <text
              x="4"
              y="45"
              fontFamily="'Inter', sans-serif"
              fontWeight="700"
              fontSize="25"
              letterSpacing="-0.5"
              fill="#4B5563"
            >
              JAPANFOUNDATION
            </text>
            <text
              x="5"
              y="76"
              fontFamily="'Noto Sans JP', sans-serif"
              fontWeight="500"
              fontSize="24"
              letterSpacing="14"
              fill="#4B5563"
            >
              国際交流基金
            </text>
            <g transform="translate(248, 8) scale(0.95)">
              <path d="M24 38 C10 18, 28 2, 34 22 C36 29, 30 35, 24 38 Z" fill="#7C3AED" />
              <path d="M24 38 C36 10, 56 14, 44 32 C38 40, 30 39, 24 38 Z" fill="#8B5CF6" />
              <path d="M24 38 C6 34, 2 52, 18 54 C24 55, 25 45, 24 38 Z" fill="#6D28D9" />
              <path d="M24 38 C32 42, 42 58, 28 64 C20 67, 21 48, 24 38 Z" fill="#7C3AED" />
            </g>
            <g transform="translate(310, 14)">
              <path d="M18 0 H28 V24 C28 31, 23 35, 15 35 H6 V27 H14 C17 27, 18 26, 18 23 Z" fill="#111827" />
              <path d="M36 0 H62 V8 H46 V14 H59 V21 H46 V35 H36 Z" fill="#111827" />
              <path d="M68 0 H98 V8 H88 V35 H78 V8 H68 Z" fill="#111827" />
              <text
                x="5"
                y="64"
                fontFamily="'Inter', sans-serif"
                fontWeight="800"
                fontSize="24"
                letterSpacing="1.5"
                fill="#111827"
              >
                Bas
              </text>
              <rect x="57" y="49" width="5" height="15" fill="#111827" />
              <circle cx="59.5" cy="43" r="3.5" fill="none" stroke="#7C3AED" strokeWidth="2.2" />
              <path d="M59.5 39.5 A3.5 3.5 0 0 1 63 43" fill="none" stroke="#16A34A" strokeWidth="2.2" />
              <path d="M63 43 A3.5 3.5 0 0 1 59.5 46.5" fill="none" stroke="#E11D48" strokeWidth="2.2" />
              <text
                x="66"
                y="64"
                fontFamily="'Inter', sans-serif"
                fontWeight="800"
                fontSize="24"
                letterSpacing="1"
                fill="#111827"
              >
                c
              </text>
            </g>
          </svg>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Home Language Translate Selector */}
          <div className="relative">
            <div className="flex items-center gap-1.5 bg-purple-50 border border-purple-300 text-purple-900 rounded-lg px-2.5 py-1.5 text-xs font-semibold shadow-sm">
              <i className="fas fa-language text-purple-700 text-sm" />
              <select
                value={homeLang}
                onChange={(e) => onChangeLang(e.target.value as HomeLanguageCode)}
                className="bg-transparent outline-none cursor-pointer pr-1 text-purple-950 font-semibold"
              >
                <option value="ja">日本語 (Default)</option>
                <option value="en">English</option>
                <option value="id">Bahasa Indonesia</option>
                <option value="zh">中文 (Chinese)</option>
                <option value="my">မြန်မာ (Myanmar)</option>
                <option value="ko">한국어 (Korean)</option>
                <option value="th">ไทย (Thai)</option>
                <option value="vi">Tiếng Việt (Vietnamese)</option>
                <option value="km">ខ្មែរ (Khmer)</option>
                <option value="mn">Монгол (Mongolian)</option>
                <option value="ne">नेपाली (Nepali)</option>
              </select>
            </div>
          </div>

          {/* Profile Icon Button */}
          <button
            type="button"
            onClick={onOpenProfileModal}
            className="bg-white hover:bg-purple-50 text-purple-900 border border-purple-300 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 transition"
          >
            {loggedInVvipAccount && loggedInVvipAccount.jpId ? (
              <div className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[11px] font-extrabold">
                {(loggedInVvipAccount.fullName || 'J').charAt(0).toUpperCase()}
              </div>
            ) : (
              <div className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-xs font-bold">
                <i className="fas fa-user" />
              </div>
            )}
            <span className="max-w-[110px] truncate">
              {loggedInVvipAccount && loggedInVvipAccount.jpId
                ? loggedInVvipAccount.fullName || loggedInVvipAccount.jpId
                : 'Profil'}
            </span>
          </button>

          {/* Admin Settings Gear Button */}
          <button
            type="button"
            onClick={onOpenAdminSettings}
            title="Pengaturan Admin"
            className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm flex items-center gap-1.5 transition relative"
          >
            <i className="fas fa-cog" />
            <span className="hidden sm:inline">Pengaturan</span>
            {isAdmin && pendingAdminCount > 0 && (
              <span className="-top-1.5 -right-1.5 absolute bg-red-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow">
                {pendingAdminCount > 99 ? '99+' : pendingAdminCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Main Home Content */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-6">
        {homeCategoryView !== 'root' && (
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold text-purple-800">
            <button
              type="button"
              onClick={() => onSetCategoryView('root')}
              className="hover:underline flex items-center gap-1.5 bg-purple-100/80 hover:bg-purple-200/80 px-3 py-1.5 rounded-lg transition"
            >
              <i className="fas fa-arrow-left" />
              <span>{t.backRoot}</span>
            </button>
            <span className="text-purple-400">/</span>
            <span className="font-bold text-purple-950">
              {homeCategoryView === 'vvip' ? t.vvipTitle : t.freeTitle}
            </span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-purple-200">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-bold text-purple-950">{heading}</h2>
              {homeCategoryView !== 'root' && (
                <span
                  className={
                    homeCategoryView === 'vvip'
                      ? 'text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300'
                      : 'text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300'
                  }
                >
                  {homeCategoryView === 'vvip' ? t.vvipBadge : t.freeBadge}
                </span>
              )}
            </div>
            <p className="text-sm text-purple-700/80 mt-1">{subheading}</p>
          </div>

          {isAdmin && homeCategoryView === 'vvip' && (
            <button
              type="button"
              onClick={onOpenCreateFolder}
              className="bg-purple-700 hover:bg-purple-800 text-white font-semibold px-4 py-2.5 rounded-lg shadow-md flex items-center justify-center gap-2 transition"
            >
              <i className="fas fa-folder-plus" />
              <span>{t.createFolder}</span>
            </button>
          )}
        </div>

        {/* Admin Active / Archived Filter Tabs */}
        {isAdmin && homeCategoryView === 'vvip' && (
          <div className="flex items-center gap-2 mb-5">
            <button
              type="button"
              onClick={() => onSetFolderViewMode('active')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                homeFolderViewMode === 'active'
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-50'
              }`}
            >
              <i className="fas fa-folder-open mr-1.5" />
              <span>{t.tabActive}</span>
            </button>
            <button
              type="button"
              onClick={() => onSetFolderViewMode('archived')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
                homeFolderViewMode === 'archived'
                  ? 'bg-purple-700 text-white shadow-sm'
                  : 'bg-white text-purple-800 border border-purple-200 hover:bg-purple-50'
              }`}
            >
              <i className="fas fa-archive mr-1.5" />
              <span>{t.tabArchived}</span>
            </button>
          </div>
        )}

        {/* Root Category Cards */}
        {homeCategoryView === 'root' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Parent Folder 1: Kisi Kisi VVIP */}
            <div
              onClick={() => onSetCategoryView('vvip')}
              className="bg-white rounded-2xl border-2 border-purple-200 hover:border-purple-600 shadow-sm hover:shadow-lg p-6 cursor-pointer transition flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-700 to-indigo-700 text-white flex items-center justify-center text-2xl shadow">
                    <i className="fas fa-crown" />
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                    {t.vvipBadge}
                  </span>
                </div>
                <h3 className="font-extrabold text-xl text-gray-900 group-hover:text-purple-800 transition flex items-center gap-2">
                  <i className="fas fa-folder text-purple-600" />
                  <span>{t.vvipTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">{t.vvipDesc}</p>
              </div>
              <div className="mt-6 pt-3.5 border-t border-purple-100 flex items-center justify-between text-xs font-bold text-purple-800">
                <span>
                  <i className="fas fa-layer-group mr-1.5" />
                  {activeVvipCount} Folder Latihan VVIP (Jitensha, dll)
                </span>
                <span className="group-hover:translate-x-1 transition-transform">
                  Buka Folder <i className="fas fa-chevron-right ml-1" />
                </span>
              </div>
            </div>

            {/* Parent Folder 2: Latihan Soal Free */}
            <div
              onClick={() => onSetCategoryView('free')}
              className="bg-white rounded-2xl border-2 border-emerald-200 hover:border-[#58852C] shadow-sm hover:shadow-lg p-6 cursor-pointer transition flex flex-col justify-between group relative overflow-hidden"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#58852C] to-emerald-600 text-white flex items-center justify-center text-2xl shadow">
                    <i className="fas fa-robot" />
                  </div>
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                    {t.freeBadge}
                  </span>
                </div>
                <h3 className="font-extrabold text-xl text-gray-900 group-hover:text-[#58852C] transition flex items-center gap-2">
                  <i className="fas fa-folder-open text-[#58852C]" />
                  <span>{t.freeTitle}</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">{t.freeDesc}</p>
              </div>
              <div className="mt-6 pt-3.5 border-t border-emerald-100 flex items-center justify-between text-xs font-bold text-[#58852C]">
                <span>
                  <i className="fas fa-cubes mr-1.5" />
                  {freeFolders.length} Folder Paket × 50 Soal
                </span>
                <span className="group-hover:translate-x-1 transition-transform">
                  Buka 50 Paket <i className="fas fa-chevron-right ml-1" />
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Free Folders Grid */}
        {homeCategoryView === 'free' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {freeFolders.map((folder) => {
              const c1 = (folder.sections?.[1] || []).length;
              const c2 = (folder.sections?.[2] || []).length;
              const c3 = (folder.sections?.[3] || []).length;
              const c4 = (folder.sections?.[4] || []).length;
              const total = c1 + c2 + c3 + c4;
              return (
                <div
                  key={folder.id}
                  onClick={() => onSelectFolder(folder.id)}
                  className="bg-white rounded-xl border border-emerald-200 hover:border-[#58852C] shadow-sm hover:shadow-md p-5 cursor-pointer transition flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="w-11 h-11 rounded-lg bg-emerald-100 text-[#58852C] flex items-center justify-center text-xl group-hover:bg-[#58852C] group-hover:text-white transition">
                        <i className="fas fa-folder" />
                      </div>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-700 border border-gray-200 px-2 py-0.5 rounded-full">
                        <i className="fas fa-lock mr-1 text-gray-500" />
                        FREE
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-gray-900 group-hover:text-[#58852C] transition leading-snug">
                      {folder.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {t.totalQuestions.replace('{n}', String(total))}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-emerald-100 grid grid-cols-4 gap-1 text-center text-[10px] text-emerald-950">
                    <div className="bg-emerald-50 rounded py-1">
                      <strong>S1:</strong> {c1}
                    </div>
                    <div className="bg-emerald-50 rounded py-1">
                      <strong>S2:</strong> {c2}
                    </div>
                    <div className="bg-emerald-50 rounded py-1">
                      <strong>S3:</strong> {c3}
                    </div>
                    <div className="bg-emerald-50 rounded py-1">
                      <strong>S4:</strong> {c4}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* VVIP Folders Grid */}
        {homeCategoryView === 'vvip' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {visibleVvipFolders.length === 0 ? (
              <div className="col-span-full bg-white border-2 border-dashed border-purple-200 rounded-xl p-10 text-center text-purple-800/70 text-sm">
                <i className="fas fa-folder-open text-3xl text-purple-300 mb-2 block" />
                {homeFolderViewMode === 'archived' ? t.emptyArchived : t.emptyActive}
              </div>
            ) : (
              visibleVvipFolders.map((folder) => {
                const c1 = (folder.sections?.[1] || []).length;
                const c2 = (folder.sections?.[2] || []).length;
                const c3 = (folder.sections?.[3] || []).length;
                const c4 = (folder.sections?.[4] || []).length;
                const total = c1 + c2 + c3 + c4;

                return (
                  <div
                    key={folder.id}
                    onClick={() => onSelectFolder(folder.id)}
                    className="bg-white rounded-xl border border-purple-200 hover:border-purple-600 shadow-sm hover:shadow-md p-5 cursor-pointer transition flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="w-11 h-11 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center text-xl group-hover:bg-purple-700 group-hover:text-white transition">
                          <i className={`fas ${folder.archived ? 'fa-archive' : 'fa-folder'}`} />
                        </div>
                        {isAdmin && (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenEditorForFolder(folder.id);
                              }}
                              title={t.editTitle}
                              className="text-purple-400 hover:text-purple-700 p-1.5 rounded hover:bg-purple-50 transition"
                            >
                              <i className="fas fa-cog" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => onToggleArchiveFolder(folder.id, e)}
                              title={folder.archived ? t.unarchiveTitle : t.archiveTitle}
                              className="text-purple-400 hover:text-amber-600 p-1.5 rounded hover:bg-amber-50 transition"
                            >
                              <i className={`fas ${folder.archived ? 'fa-box-open' : 'fa-archive'}`} />
                            </button>
                            {vvipFolders.length > 1 && (
                              <button
                                type="button"
                                onClick={(e) => onDeleteFolder(folder.id, e)}
                                title={t.deleteTitle}
                                className="text-purple-400 hover:text-red-600 p-1.5 rounded hover:bg-red-50 transition"
                              >
                                <i className="fas fa-trash-alt" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-purple-800 transition">
                          {folder.title}
                        </h3>
                        <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                          VVIP
                        </span>
                        {folder.archived && (
                          <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                            {t.archivedBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {t.totalQuestions.replace('{n}', String(total))}
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-purple-100 grid grid-cols-4 gap-1 text-center text-[10px] text-purple-900">
                      <div className="bg-purple-50 rounded py-1">
                        <strong>S1:</strong> {c1}
                      </div>
                      <div className="bg-purple-50 rounded py-1">
                        <strong>S2:</strong> {c2}
                      </div>
                      <div className="bg-purple-50 rounded py-1">
                        <strong>S3:</strong> {c3}
                      </div>
                      <div className="bg-purple-50 rounded py-1">
                        <strong>S4:</strong> {c4}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </main>

      {/* Bottom Center Japanese Watermark */}
      <footer className="w-full py-4 px-4 text-center border-t border-purple-100/80 mt-auto">
        <a
          href="https://www.instagram.com/dikaadake/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-purple-900/60 hover:text-purple-700 transition"
        >
          <i className="fab fa-instagram text-sm" />
          <span>このウェブサイトは Instagram: dikaadake によって作成されました</span>
        </a>
      </footer>
    </div>
  );
};
