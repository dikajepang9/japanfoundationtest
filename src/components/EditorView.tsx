import React, { useState } from 'react';
import { JftFolder, QuestionItem } from '../types/jft';

interface EditorViewProps {
  folder: JftFolder;
  adminEmail: string | null;
  onExit: () => void;
  onSaveToCloud: (updatedSections: JftFolder['sections']) => Promise<void>;
  onOpenCropper: (src: string, onApply: (croppedDataUrl: string) => void) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
  onLoading: (text: string | null) => void;
}

const SECTION_TITLES: Record<number, string> = {
  1: 'Daftar Soal Sesi 1: Moji & Goi',
  2: 'Daftar Soal Sesi 2: Kaiwa & Hyogen',
  3: 'Daftar Soal Sesi 3: Chokai (Listening)',
  4: 'Daftar Soal Sesi 4: Dokkai (Reading)',
};

const LETTERS = ['A', 'B', 'C', 'D'];

export const EditorView: React.FC<EditorViewProps> = ({
  folder,
  adminEmail,
  onExit,
  onSaveToCloud,
  onOpenCropper,
  onToast,
  onLoading,
}) => {
  const [currentTab, setCurrentTab] = useState<1 | 2 | 3 | 4>(1);
  const [draftSections, setDraftSections] = useState<JftFolder['sections']>(() =>
    JSON.parse(JSON.stringify(folder.sections || { 1: [], 2: [], 3: [], 4: [] }))
  );
  const [numberDrafts, setNumberDrafts] = useState<Record<string, string>>({});

  const list = draftSections[currentTab] || [];

  const updateQuestion = (qIdx: number, updater: (q: QuestionItem) => QuestionItem) => {
    setDraftSections((prev) => {
      const nextList = [...(prev[currentTab] || [])];
      if (!nextList[qIdx]) return prev;
      nextList[qIdx] = updater({ ...nextList[qIdx] });
      return { ...prev, [currentTab]: nextList };
    });
  };

  const handleAddQuestion = () => {
    const newQ: QuestionItem = {
      id: `q_${currentTab}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      questionMode: 'text_image',
      text: '',
      textAlign: 'left',
      image: '',
      imagePosition: 'bottom',
      imageAlign: 'center',
      imageWidth: 65,
      audio: '',
      audioName: '',
      optionCount: 3,
      optionType: 'text',
      options: ['', '', '', ''],
      correctIndex: 0,
      hasSecondSubQ: false,
      subQ2Text: '',
      subQ2OptionCount: 3,
      subQ2OptionType: 'text',
      subQ2Options: ['', '', '', ''],
      subQ2CorrectIndex: 0,
      translations: { Indonesian: '', English: '' },
    };
    setDraftSections((prev) => ({
      ...prev,
      [currentTab]: [...(prev[currentTab] || []), newQ],
    }));
  };

  const handleRemoveQuestion = (qIdx: number) => {
    setDraftSections((prev) => {
      const nextList = [...(prev[currentTab] || [])];
      nextList.splice(qIdx, 1);
      return { ...prev, [currentTab]: nextList };
    });
  };

  const handleMoveUpDown = (qIdx: number, direction: -1 | 1) => {
    const targetIdx = qIdx + direction;
    if (targetIdx < 0 || targetIdx >= list.length) return;
    setDraftSections((prev) => {
      const nextList = [...(prev[currentTab] || [])];
      const [moved] = nextList.splice(qIdx, 1);
      nextList.splice(targetIdx, 0, moved);
      return { ...prev, [currentTab]: nextList };
    });
    setNumberDrafts({});
    onToast(`Soal dipindahkan ke Nomor #${targetIdx + 1}`, 'info');
  };

  const handleCommitQuestionOrder = (currentIdx: number, rawVal: string) => {
    setNumberDrafts((prev) => {
      const copy = { ...prev };
      delete copy[`${currentTab}_${currentIdx}`];
      return copy;
    });
    const parsed = parseInt(rawVal, 10);
    if (Number.isNaN(parsed)) return;
    const clampedNumber = Math.max(1, Math.min(list.length, parsed));
    const targetIdx = clampedNumber - 1;
    if (targetIdx === currentIdx) return;

    setDraftSections((prev) => {
      const nextList = [...(prev[currentTab] || [])];
      const [moved] = nextList.splice(currentIdx, 1);
      nextList.splice(targetIdx, 0, moved);
      return { ...prev, [currentTab]: nextList };
    });
    onToast(`Urutan soal diubah ke Nomor #${clampedNumber}`, 'success');
  };

  const handleApplyLayoutToAll = (sourceIdx: number) => {
    const srcQ = list[sourceIdx];
    if (!srcQ) return;
    const layoutProps = {
      textAlign: srcQ.textAlign || 'left',
      imagePosition: srcQ.imagePosition || 'bottom',
      imageAlign: srcQ.imageAlign || 'center',
      imageWidth: srcQ.imageWidth || 65,
    };

    setDraftSections((prev) => {
      const updated = { ...prev };
      ([1, 2, 3, 4] as const).forEach((s) => {
        updated[s] = (prev[s] || []).map((item) => ({
          ...item,
          ...layoutProps,
        }));
      });
      return updated;
    });
    onToast('Tata letak teks & gambar berhasil diterapkan ke semua soal!', 'success');
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>, qIdx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onLoading(`Membaca file audio (${file.name})...`);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = typeof ev.target?.result === 'string' ? ev.target.result : '';
      updateQuestion(qIdx, (q) => ({ ...q, audio: result, audioName: file.name }));
      onLoading(null);
      onToast(`Audio "${file.name}" berhasil dimuat!`, 'success');
    };
    reader.onerror = () => {
      onLoading(null);
      onToast('Gagal membaca file audio dari perangkat.', 'error');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleQuestionImageUpload = (e: React.ChangeEvent<HTMLInputElement>, qIdx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = typeof ev.target?.result === 'string' ? ev.target.result : '';
      if (src) {
        onOpenCropper(src, (croppedDataUrl) => {
          updateQuestion(qIdx, (q) => ({ ...q, image: croppedDataUrl }));
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleOptionImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    qIdx: number,
    subNum: 1 | 2,
    optIdx: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const src = typeof ev.target?.result === 'string' ? ev.target.result : '';
      if (src) {
        onOpenCropper(src, (croppedDataUrl) => {
          updateQuestion(qIdx, (q) => {
            if (subNum === 2) {
              const opts = [...(q.subQ2Options || ['', '', '', ''])];
              opts[optIdx] = croppedDataUrl;
              return { ...q, subQ2Options: opts };
            }
            const opts = [...(q.options || ['', '', '', ''])];
            opts[optIdx] = croppedDataUrl;
            return { ...q, options: opts };
          });
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const renderOptionFields = (q: QuestionItem, qIdx: number, subNum: 1 | 2) => {
    const isSub2 = subNum === 2;
    const optCount = isSub2 ? q.subQ2OptionCount || 3 : q.optionCount || 3;
    const optType = isSub2 ? q.subQ2OptionType || 'text' : q.optionType || 'text';
    const optionsArr = isSub2 ? q.subQ2Options || ['', '', '', ''] : q.options || ['', '', '', ''];
    const correctIdx = isSub2 ? q.subQ2CorrectIndex ?? 0 : q.correctIndex ?? 0;

    return (
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-gray-700">
            Opsi Jawaban {isSub2 ? '(Pertanyaan 2)' : ''} — Pilih Jawaban Benar:
          </span>
          <div className="flex items-center gap-2">
            <select
              value={optCount}
              onChange={(e) => {
                const count = Number(e.target.value);
                updateQuestion(qIdx, (item) => {
                  if (isSub2) {
                    return {
                      ...item,
                      subQ2OptionCount: count,
                      subQ2CorrectIndex:
                        (item.subQ2CorrectIndex || 0) >= count ? 0 : item.subQ2CorrectIndex,
                    };
                  }
                  return {
                    ...item,
                    optionCount: count,
                    correctIndex: (item.correctIndex || 0) >= count ? 0 : item.correctIndex,
                  };
                });
              }}
              className="border border-gray-300 rounded px-2 py-1 text-xs font-semibold bg-white"
            >
              <option value={3}>3 Opsi (A - C)</option>
              <option value={4}>4 Opsi (A - D)</option>
            </select>
            <select
              value={optType}
              onChange={(e) => {
                const type = e.target.value as 'text' | 'image';
                updateQuestion(qIdx, (item) =>
                  isSub2
                    ? { ...item, subQ2OptionType: type, subQ2Options: ['', '', '', ''] }
                    : { ...item, optionType: type, options: ['', '', '', ''] }
                );
              }}
              className="border border-gray-300 rounded px-2 py-1 text-xs font-semibold bg-white"
            >
              <option value="text">Opsi Teks</option>
              <option value="image">Opsi Gambar</option>
            </select>
          </div>
        </div>

        <div className="space-y-2">
          {Array.from({ length: optCount }).map((_, i) => {
            const isCorrect = correctIdx === i;
            const val = optionsArr[i] || '';
            return (
              <div
                key={i}
                className={`flex items-center gap-2.5 p-2 rounded border ${
                  isCorrect ? 'border-green-500 bg-green-50/50' : 'border-gray-200 bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name={`correct_${currentTab}_${q.id}_${subNum}`}
                  checked={isCorrect}
                  onChange={() =>
                    updateQuestion(qIdx, (item) =>
                      isSub2 ? { ...item, subQ2CorrectIndex: i } : { ...item, correctIndex: i }
                    )
                  }
                  title="Tandai sebagai jawaban benar"
                  className="w-4 h-4 text-green-600 cursor-pointer"
                />
                <span className="font-bold text-xs w-5 text-center">{LETTERS[i]}</span>
                {optType === 'text' ? (
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => {
                      const nextVal = e.target.value;
                      updateQuestion(qIdx, (item) => {
                        if (isSub2) {
                          const opts = [...(item.subQ2Options || ['', '', '', ''])];
                          opts[i] = nextVal;
                          return { ...item, subQ2Options: opts };
                        }
                        const opts = [...(item.options || ['', '', '', ''])];
                        opts[i] = nextVal;
                        return { ...item, options: opts };
                      });
                    }}
                    placeholder={`Teks opsi ${LETTERS[i]}...`}
                    className="flex-1 border border-gray-300 rounded px-2.5 py-1.5 text-xs bg-white"
                  />
                ) : (
                  <div className="flex-1 flex items-center gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleOptionImageUpload(e, qIdx, subNum, i)}
                      className="text-[11px] text-gray-600"
                    />
                    {val && <img src={val} alt="" className="h-10 w-10 object-cover rounded border" />}
                  </div>
                )}
                {isCorrect && (
                  <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded">
                    Benar
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-100 min-h-screen">
      {/* Editor Header */}
      <header className="bg-gray-900 text-white px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 shadow">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onExit}
            className="bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5"
          >
            <i className="fas fa-arrow-left" /> Kembali
          </button>
          <div>
            <h1 className="font-bold text-base sm:text-lg flex items-center gap-2">
              <span>Editor Soal:</span>
              <span className="text-[#8CE03B]">{folder.title}</span>
            </h1>
            <p className="text-[11px] text-gray-400">
              Perubahan otomatis tersinkronisasi ke semua perangkat (HP/PC) saat disimpan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {adminEmail && (
            <span className="text-xs text-gray-300 hidden md:inline mr-2">{adminEmail}</span>
          )}
          <button
            type="button"
            onClick={() => onSaveToCloud(draftSections)}
            className="cbt-green cbt-green-hover text-white font-bold px-4 py-2 rounded text-xs sm:text-sm shadow flex items-center gap-2"
          >
            <i className="fas fa-save" />
            <span>Simpan Perubahan</span>
          </button>
        </div>
      </header>

      {/* Section Tabs */}
      <div className="bg-white border-b border-gray-200 px-4 sm:px-6 flex overflow-x-auto">
        {(
          [
            { id: 1, label: 'Sesi 1: Moji & Goi' },
            { id: 2, label: 'Sesi 2: Kaiwa & Hyogen' },
            { id: 3, label: 'Sesi 3: Chokai (Listening)' },
            { id: 4, label: 'Sesi 4: Dokkai (Reading)' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCurrentTab(tab.id)}
            className={`px-4 py-3 text-xs sm:text-sm whitespace-nowrap border-b-2 transition ${
              currentTab === tab.id
                ? 'font-bold border-[#58852C] text-[#58852C]'
                : 'font-semibold border-transparent text-gray-500 hover:text-gray-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Editor Body */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 sm:p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div>
            <h2 className="font-bold text-gray-800">{SECTION_TITLES[currentTab]}</h2>
            <p className="text-xs text-gray-500">
              Tambah soal tanpa batas, atur urutan nomor soal secara langsung atau geser naik/turun, dan upload gambar/audio.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold bg-purple-100 text-purple-800 px-3 py-2 rounded">
              Total: {list.length} Soal
            </span>
            <button
              type="button"
              onClick={handleAddQuestion}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3.5 py-2 rounded text-xs sm:text-sm flex items-center gap-1.5 shadow"
            >
              <i className="fas fa-plus" /> Tambah Soal
            </button>
          </div>
        </div>

        {/* Questions List */}
        {list.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-10 text-center text-gray-500 text-sm">
            Belum ada soal di sesi ini. Klik tombol <strong>+ Tambah Soal</strong> di atas untuk membuat soal baru.
          </div>
        ) : (
          <div className="space-y-6">
            {list.map((q, qIdx) => {
              const mode = q.questionMode || 'text_image';
              const textAlign = q.textAlign || 'left';
              const imgPos = q.imagePosition || 'bottom';
              const imgAlign = q.imageAlign || 'center';
              const imgWidth = Math.max(20, Math.min(100, Number(q.imageWidth) || 65));
              const draftOrderKey = `${currentTab}_${qIdx}`;
              const displayNumberVal =
                numberDrafts[draftOrderKey] !== undefined
                  ? numberDrafts[draftOrderKey]
                  : String(qIdx + 1);
              const textAlignCls =
                textAlign === 'center'
                  ? 'text-center'
                  : textAlign === 'right'
                  ? 'text-right'
                  : 'text-left';

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 space-y-4"
                >
                  {/* Top Card Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 pb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="inline-flex items-center bg-[#58852C] text-white rounded overflow-hidden shadow-xs">
                        <span className="text-xs font-bold pl-2.5 pr-1.5 py-1">Nomor Soal #</span>
                        <input
                          type="number"
                          min={1}
                          max={list.length}
                          value={displayNumberVal}
                          onChange={(e) =>
                            setNumberDrafts((prev) => ({
                              ...prev,
                              [draftOrderKey]: e.target.value,
                            }))
                          }
                          onBlur={(e) => handleCommitQuestionOrder(qIdx, e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              (e.target as HTMLInputElement).blur();
                            }
                          }}
                          title={`Ketik nomor urutan soal (1 - ${list.length}) lalu tekan Enter`}
                          className="w-12 bg-white text-gray-900 font-extrabold text-xs text-center py-1 px-1 outline-none border-y border-[#58852C]"
                        />
                        <button
                          type="button"
                          onClick={() => handleMoveUpDown(qIdx, -1)}
                          disabled={qIdx === 0}
                          title="Geser Soal ke Atas"
                          className="px-2 py-1 hover:bg-[#496f24] disabled:opacity-40 disabled:cursor-not-allowed text-xs border-l border-white/25 transition"
                        >
                          <i className="fas fa-arrow-up" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveUpDown(qIdx, 1)}
                          disabled={qIdx === list.length - 1}
                          title="Geser Soal ke Bawah"
                          className="px-2 py-1 hover:bg-[#496f24] disabled:opacity-40 disabled:cursor-not-allowed text-xs border-l border-white/25 transition"
                        >
                          <i className="fas fa-arrow-down" />
                        </button>
                      </div>

                      <div className="inline-flex rounded-md shadow-xs border border-gray-300 overflow-hidden text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuestion(qIdx, (item) => ({
                              ...item,
                              questionMode: 'text_image',
                            }))
                          }
                          className={`px-2.5 py-1 font-semibold transition ${
                            mode !== 'image_only'
                              ? 'bg-gray-800 text-white'
                              : 'bg-white text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          Teks + Gambar
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuestion(qIdx, (item) => ({
                              ...item,
                              questionMode: 'image_only',
                            }))
                          }
                          className={`px-2.5 py-1 font-semibold transition ${
                            mode === 'image_only'
                              ? 'bg-gray-800 text-white'
                              : 'bg-white text-gray-700 hover:bg-gray-50'
                          }`}
                        >
                          Khusus Gambar (Tanpa Teks)
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveQuestion(qIdx)}
                      className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1"
                    >
                      <i className="fas fa-trash" /> Hapus Soal
                    </button>
                  </div>

                  {/* Audio Upload for Section 3 */}
                  {currentTab === 3 && (
                    <div className="bg-purple-50 border border-purple-200 rounded p-3.5 space-y-2">
                      <label className="block text-xs font-bold text-purple-900">
                        <i className="fas fa-headphones mr-1" /> File Audio Listening (Tanpa Batas Ukuran - Mendukung MP3/WAV/M4A Besar):
                      </label>
                      <div className="flex flex-wrap items-center gap-3">
                        <label className="cursor-pointer bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-3.5 py-2 rounded shadow-xs inline-flex items-center gap-2 transition">
                          <i className="fas fa-folder-open" />
                          <span>Pilih File Audio / MP3 dari Perangkat</span>
                          <input
                            type="file"
                            accept="audio/*,video/mp4,.mp3,.wav,.m4a,.ogg,.aac,.flac,.opus,.3gp,*/*"
                            onChange={(e) => handleAudioUpload(e, qIdx)}
                            className="hidden"
                          />
                        </label>
                        {q.audio ? (
                          <>
                            <span className="text-xs font-semibold text-green-700 bg-green-100 px-2.5 py-1 rounded">
                              <i className="fas fa-check-circle mr-1" />
                              {q.audioName || 'Audio Terpasang'}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuestion(qIdx, (item) => ({
                                  ...item,
                                  audio: '',
                                  audioName: '',
                                }))
                              }
                              className="text-xs text-red-600 hover:underline font-semibold"
                            >
                              Hapus Audio
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-gray-500">Belum ada file audio dipilih</span>
                        )}
                      </div>
                      {q.audio && <audio controls src={q.audio} className="w-full h-9 mt-2" />}
                    </div>
                  )}

                  {/* Question Text */}
                  {mode !== 'image_only' ? (
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="block text-xs font-bold text-gray-700">
                          Teks Pertanyaan / Bacaan{' '}
                          <span className="font-normal text-gray-500">
                            (Spasi, Enter paragraf baru &amp; percakapan A/B tampil persis di layar ujian)
                          </span>
                          :
                        </label>
                        <div className="flex items-center gap-1 bg-gray-100 p-1 rounded border border-gray-200">
                          <span className="text-[10px] font-semibold text-gray-500 px-1.5">
                            Perataan Teks:
                          </span>
                          {(['left', 'center', 'right'] as const).map((align) => (
                            <button
                              key={align}
                              type="button"
                              onClick={() =>
                                updateQuestion(qIdx, (item) => ({ ...item, textAlign: align }))
                              }
                              title={`Rata ${align}`}
                              className={`px-2 py-1 rounded text-xs ${
                                textAlign === align
                                  ? 'bg-[#58852C] text-white font-bold'
                                  : 'text-gray-700 hover:bg-gray-200'
                              }`}
                            >
                              <i className={`fas fa-align-${align}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <textarea
                        rows={4}
                        value={q.text || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateQuestion(qIdx, (item) => ({ ...item, text: val }));
                        }}
                        placeholder={
                          'Contoh:\nA: おすすめのベトナム料理はありますか。\nB: バインカンがおいしいですよ。 ____、食べてみてください。'
                        }
                        className={`w-full border border-gray-300 focus:border-[#58852C] rounded p-3 text-sm leading-relaxed outline-none ${textAlignCls}`}
                      />
                    </div>
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 rounded px-3.5 py-2.5 text-xs text-amber-900 flex items-center gap-2">
                      <i className="fas fa-image text-amber-600" />
                      <span>
                        Mode <strong>Khusus Gambar</strong> aktif: Soal ini hanya menampilkan gambar tanpa kotak teks pertanyaan.
                      </span>
                    </div>
                  )}

                  {/* Image Upload + Layout Controls */}
                  <div className="bg-gray-50 border border-gray-200 rounded p-3.5 space-y-2">
                    <label className="block text-xs font-bold text-gray-700">
                      <i className="far fa-image mr-1" /> Upload Gambar Soal (Bisa Crop Manual, Tanpa Garis Stroke, Terkunci Saat Ujian):
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleQuestionImageUpload(e, qIdx)}
                        className="text-xs text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-gray-800 file:text-white hover:file:bg-gray-700"
                      />
                    </div>

                    {q.image && (
                      <div className="mt-3 pt-3 border-t border-gray-200 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {mode !== 'image_only' && (
                            <div>
                              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                                Posisi Gambar thd Teks:
                              </label>
                              <select
                                value={imgPos}
                                onChange={(e) =>
                                  updateQuestion(qIdx, (item) => ({
                                    ...item,
                                    imagePosition: e.target.value as QuestionItem['imagePosition'],
                                  }))
                                }
                                className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs font-semibold bg-white"
                              >
                                <option value="bottom">Di Bawah Teks</option>
                                <option value="top">Di Atas Teks</option>
                                <option value="left">Di Samping Kiri Teks</option>
                                <option value="right">Di Samping Kanan Teks</option>
                              </select>
                            </div>
                          )}
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">
                              Perataan Gambar:
                            </label>
                            <select
                              value={imgAlign}
                              onChange={(e) =>
                                updateQuestion(qIdx, (item) => ({
                                  ...item,
                                  imageAlign: e.target.value as QuestionItem['imageAlign'],
                                }))
                              }
                              className="w-full border border-gray-300 rounded px-2.5 py-1.5 text-xs font-semibold bg-white"
                            >
                              <option value="left">Kiri (Left)</option>
                              <option value="center">Tengah (Center)</option>
                              <option value="right">Kanan (Right)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-gray-700 mb-1">
                              Ukuran Gambar:{' '}
                              <span className="text-[#58852C]">{imgWidth}%</span>
                            </label>
                            <input
                              type="range"
                              min={25}
                              max={100}
                              step={5}
                              value={imgWidth}
                              onChange={(e) =>
                                updateQuestion(qIdx, (item) => ({
                                  ...item,
                                  imageWidth: Number(e.target.value),
                                }))
                              }
                              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#58852C]"
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 bg-white p-2.5 rounded border border-gray-200">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!q.image) return;
                                onOpenCropper(q.image, (cropped) =>
                                  updateQuestion(qIdx, (item) => ({ ...item, image: cropped }))
                                );
                              }}
                              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded flex items-center gap-1.5"
                            >
                              <i className="fas fa-crop-alt" /> Crop Manual Ulang
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuestion(qIdx, (item) => ({ ...item, image: '' }))
                              }
                              className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-semibold px-3 py-1.5 rounded"
                            >
                              Hapus Gambar
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleApplyLayoutToAll(qIdx)}
                            className="bg-purple-700 hover:bg-purple-800 text-white text-xs font-bold px-3 py-1.5 rounded shadow-xs flex items-center gap-1.5"
                          >
                            <i className="fas fa-clone" /> Terapkan Tata Letak ke Semua Soal
                          </button>
                        </div>

                        <div className="bg-white p-3 rounded border border-dashed border-gray-300">
                          <div className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">
                            Preview Gambar di Layar Ujian (Tanpa Garis Stroke &amp; Terkunci Anti-Download):
                          </div>
                          <div
                            className={`w-full flex ${
                              imgAlign === 'left'
                                ? 'justify-start'
                                : imgAlign === 'right'
                                ? 'justify-end'
                                : 'justify-center'
                            }`}
                          >
                            <img
                              src={q.image}
                              alt=""
                              style={{ width: `${imgWidth}%` }}
                              className="h-auto object-contain block"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Sub-Question 1 Options */}
                  {renderOptionFields(q, qIdx, 1)}

                  {/* Optional Sub-Question 2 for Chokai / Dokkai */}
                  {(currentTab === 3 || currentTab === 4) && (
                    <div className="pt-4 border-t border-gray-200">
                      <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-blue-800 bg-blue-50 px-3 py-2 rounded border border-blue-200">
                        <input
                          type="checkbox"
                          checked={Boolean(q.hasSecondSubQ)}
                          onChange={(e) =>
                            updateQuestion(qIdx, (item) => ({
                              ...item,
                              hasSecondSubQ: e.target.checked,
                            }))
                          }
                          className="rounded text-blue-600"
                        />
                        <span>
                          Aktifkan Pertanyaan ke-2 dalam Nomor Soal Ini (2 Pertanyaan dalam 1 Nomor)
                        </span>
                      </label>
                      {q.hasSecondSubQ && (
                        <div className="mt-4 pl-3 border-l-4 border-blue-400 space-y-3">
                          <div>
                            <label className="block text-xs font-bold text-gray-700 mb-1">
                              Teks Pertanyaan ke-2 (Spasi &amp; Baris Baru Terjaga):
                            </label>
                            <textarea
                              rows={3}
                              value={q.subQ2Text || ''}
                              onChange={(e) => {
                                const val = e.target.value;
                                updateQuestion(qIdx, (item) => ({ ...item, subQ2Text: val }));
                              }}
                              className="w-full border border-gray-300 rounded p-2.5 text-sm font-sans"
                            />
                          </div>
                          {renderOptionFields(q, qIdx, 2)}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Translations */}
                  <div className="pt-2 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                        Terjemahan Bahasa Indonesia (Untuk Tombol Your Language):
                      </label>
                      <textarea
                        rows={2}
                        value={q.translations?.Indonesian || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateQuestion(qIdx, (item) => ({
                            ...item,
                            translations: { ...(item.translations || {}), Indonesian: val },
                          }));
                        }}
                        placeholder="Opsional..."
                        className="w-full border border-gray-300 rounded p-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-600 mb-1">
                        Terjemahan English (Untuk Tombol Your Language):
                      </label>
                      <textarea
                        rows={2}
                        value={q.translations?.English || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          updateQuestion(qIdx, (item) => ({
                            ...item,
                            translations: { ...(item.translations || {}), English: val },
                          }));
                        }}
                        placeholder="Optional..."
                        className="w-full border border-gray-300 rounded p-2 text-xs"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex justify-center pb-8">
          <button
            type="button"
            onClick={handleAddQuestion}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-lg text-xs sm:text-sm flex items-center gap-2 shadow"
          >
            <i className="fas fa-plus-circle" /> Tambah Soal Baru Berikutnya
          </button>
        </div>
      </main>
    </div>
  );
};
