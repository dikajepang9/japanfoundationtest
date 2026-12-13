import React, { useEffect, useRef, useState } from 'react';
import { QuestionItem, VvipAccount } from '../types/jft';

// ==================== 1. CREATE FOLDER MODAL ====================
interface CreateFolderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (title: string) => void;
}

export const CreateFolderModal: React.FC<CreateFolderModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (isOpen) setName('');
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
        <h3 className="font-bold text-lg text-gray-900 mb-1">Buat Folder Latihan Baru</h3>
        <p className="text-xs text-gray-500 mb-4">
          Setiap folder menyimpan paket soal 4 sesi secara terpisah.
        </p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && name.trim()) {
              onConfirm(name.trim());
            }
          }}
          placeholder="Contoh: Jitensha, Bab 1-5, Tryout N4..."
          className="w-full border border-gray-300 focus:border-purple-600 rounded px-3 py-2 text-sm outline-none mb-4"
        />
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => onConfirm(name.trim())}
            className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 text-xs font-bold rounded"
          >
            Simpan Folder
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== 2. SECTION TRANSITION MODAL ====================
interface NextSectionModalProps {
  isOpen: boolean;
  currentSection: number;
  onClose: () => void;
  onConfirm: () => void;
}

export const NextSectionModal: React.FC<NextSectionModalProps> = ({
  isOpen,
  currentSection,
  onClose,
  onConfirm,
}) => {
  if (!isOpen) return null;

  const desc =
    currentSection < 4
      ? `Anda akan berpindah dari Section ${currentSection} ke Section ${currentSection + 1}. Setelah pindah, Anda tidak dapat kembali ke sesi ini.`
      : 'Ini adalah sesi terakhir (Section 4). Apakah Anda yakin ingin menyelesaikan seluruh ujian dan melihat nilai akhir?';

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-md shadow-2xl max-w-lg w-full min-h-[260px] p-6 sm:p-8 flex flex-col items-center justify-center text-center border border-gray-300">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
          Finish Current Section?
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 mb-8 max-w-sm">{desc}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <button
            type="button"
            onClick={onConfirm}
            className="w-full sm:w-auto cbt-green cbt-green-hover text-white font-bold px-6 py-3 rounded shadow flex items-center justify-center gap-2 text-sm transition"
          >
            <span>✔️ Next to Next Section</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto bg-white hover:bg-gray-100 text-black border-2 border-gray-800 font-bold px-6 py-3 rounded shadow flex items-center justify-center gap-2 text-sm transition"
          >
            <span>✖️ Cancel (Stay on This Page)</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== 3. YOUR LANGUAGE TRANSLATION MODAL ====================
interface YourLanguageModalProps {
  isOpen: boolean;
  currentSection: number;
  questionIndex: number;
  langSlotNum: 1 | 2;
  question?: QuestionItem;
  onClose: () => void;
}

export const YourLanguageModal: React.FC<YourLanguageModalProps> = ({
  isOpen,
  currentSection,
  questionIndex,
  langSlotNum,
  question,
  onClose,
}) => {
  if (!isOpen) return null;

  const isSingleSlotSection = currentSection === 1 || currentSection === 2;
  const title = isSingleSlotSection ? 'Your Language' : `Your Language ${langSlotNum}`;

  const targetTranslations =
    langSlotNum === 2 && question?.translationsSub2
      ? question.translationsSub2
      : question?.translations;

  const promptTextForFallback =
    langSlotNum === 2 && question?.subQ2Text ? question.subQ2Text : question?.text || '';

  const rows: [string, string][] = [
    [
      'English',
      targetTranslations?.English ||
        `Question ${questionIndex + 1}${langSlotNum === 2 ? ' (Part 2)' : ''}: Choose the most appropriate answer based on the Japanese prompt.\n(${promptTextForFallback})`,
    ],
    [
      'Chinese',
      targetTranslations?.Chinese ||
        `第 ${questionIndex + 1} 题${langSlotNum === 2 ? '（第2部分）' : ''}：请根据日语题目选择最合适的答案。\n（${promptTextForFallback}）`,
    ],
    [
      'Indonesian',
      targetTranslations?.Indonesian ||
        `Soal ${questionIndex + 1}${langSlotNum === 2 ? ' (Bagian 2)' : ''}: Pilihlah jawaban yang paling tepat berdasarkan teks pertanyaan bahasa Jepang.\n(${promptTextForFallback})`,
    ],
    [
      'Khmer',
      targetTranslations?.Khmer ||
        `សំណួរទី ${questionIndex + 1}៖ សូមជ្រើសរើសចម្លើយដែលត្រឹមត្រូវបំផុត។`,
    ],
    [
      'Mongolian',
      targetTranslations?.Mongolian ||
        `Асуулт ${questionIndex + 1}: Япон хэл дээрх асуултад тохирох зөв хариултыг сонгоно уу.`,
    ],
    [
      'Myanmar',
      targetTranslations?.Myanmar ||
        `မေးခွန်း ${questionIndex + 1}: ဂျပန်စာမေးခွန်းအပေါ်အခြေခံ၍ အသင့်တော်ဆုံးအဖြေကို ရွေးချယ်ပါ။`,
    ],
    [
      'Nepali',
      targetTranslations?.Nepali ||
        `प्रश्न ${questionIndex + 1}: जापानी प्रश्नको आधारमा सबैभन्दा उपयुक्त उत्तर छान्नुहोस्।`,
    ],
    [
      'Thai',
      targetTranslations?.Thai ||
        `คำถามที่ ${questionIndex + 1}: กรุณาเลือกคำตอบที่เหมาะสมที่สุดตามโจทย์ภาษาญี่ปุ่น`,
    ],
  ];

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-2xl w-full rounded shadow-2xl border-2 border-black overflow-hidden flex flex-col max-h-[85vh]">
        <div className="bg-black text-white px-4 py-2.5 flex items-center justify-between">
          <span className="font-bold text-base">{title}</span>
          <button
            type="button"
            onClick={onClose}
            className="text-white hover:text-gray-300 text-xl font-bold leading-none"
          >
            &times;
          </button>
        </div>
        <div className="overflow-y-auto divide-y divide-gray-300 text-sm">
          {rows.map(([langName, text]) => (
            <div key={langName} className="grid grid-cols-12 bg-white">
              <div className="col-span-4 sm:col-span-3 p-3.5 border-r border-gray-300 font-medium text-gray-800 flex items-center bg-gray-50/60">
                {langName}
              </div>
              <div className="col-span-8 sm:col-span-9 p-3.5 text-gray-900 whitespace-pre-line leading-relaxed">
                {text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ==================== 4. INTERACTIVE MANUAL IMAGE CROP MODAL ====================
interface ImageCropModalProps {
  isOpen: boolean;
  imageSrc: string | null;
  onClose: () => void;
  onApply: (croppedDataUrl: string) => void;
}

type CropAspect = 'free' | '1:1' | '4:3' | '16:9';
type DragMode = 'move' | 'nw' | 'ne' | 'sw' | 'se' | null;

export const ImageCropModal: React.FC<ImageCropModalProps> = ({
  isOpen,
  imageSrc,
  onClose,
  onApply,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [aspect, setAspect] = useState<CropAspect>('free');
  const dimsRef = useRef({ dw: 0, dh: 0 });
  const boxRef = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const dragRef = useRef<{
    mode: DragMode;
    startX: number;
    startY: number;
    startBox: { x: number; y: number; w: number; h: number };
  }>({
    mode: null,
    startX: 0,
    startY: 0,
    startBox: { x: 0, y: 0, w: 0, h: 0 },
  });

  const drawCanvas = () => {
    const img = imgRef.current;
    const canvas = canvasRef.current;
    if (!img || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { dw, dh } = dimsRef.current;
    const b = boxRef.current;

    ctx.clearRect(0, 0, dw, dh);
    ctx.drawImage(img, 0, 0, dw, dh);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.fillRect(0, 0, dw, b.y);
    ctx.fillRect(0, b.y + b.h, dw, dh - (b.y + b.h));
    ctx.fillRect(0, b.y, b.x, b.h);
    ctx.fillRect(b.x + b.w, b.y, dw - (b.x + b.w), b.h);

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x, b.y, b.w, b.h);

    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(b.x + b.w / 3, b.y);
    ctx.lineTo(b.x + b.w / 3, b.y + b.h);
    ctx.moveTo(b.x + (2 * b.w) / 3, b.y);
    ctx.lineTo(b.x + (2 * b.w) / 3, b.y + b.h);
    ctx.moveTo(b.x, b.y + b.h / 3);
    ctx.lineTo(b.x + b.w, b.y + b.h / 3);
    ctx.moveTo(b.x, b.y + (2 * b.h) / 3);
    ctx.lineTo(b.x + b.w, b.y + (2 * b.h) / 3);
    ctx.stroke();

    const corners = [
      [b.x, b.y],
      [b.x + b.w, b.y],
      [b.x, b.y + b.h],
      [b.x + b.w, b.y + b.h],
    ];
    ctx.fillStyle = '#58852C';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  };

  useEffect(() => {
    if (!isOpen || !imageSrc) return;
    const img = new Image();
    img.onload = () => {
      imgRef.current = img;
      const maxDisplayW = 580;
      const maxDisplayH = 340;
      const scale = Math.min(maxDisplayW / img.width, maxDisplayH / img.height, 1);
      const dw = Math.max(120, Math.round(img.width * scale));
      const dh = Math.max(90, Math.round(img.height * scale));
      dimsRef.current = { dw, dh };
      boxRef.current = { x: 0, y: 0, w: dw, h: dh };
      setAspect('free');
      if (canvasRef.current) {
        canvasRef.current.width = dw;
        canvasRef.current.height = dh;
      }
      drawCanvas();
    };
    img.src = imageSrc;
  }, [isOpen, imageSrc]);

  const applyAspect = (nextAspect: CropAspect) => {
    setAspect(nextAspect);
    const { dw, dh } = dimsRef.current;
    if (nextAspect !== 'free' && dw > 0 && dh > 0) {
      const ratio = nextAspect === '1:1' ? 1 : nextAspect === '4:3' ? 4 / 3 : 16 / 9;
      let bw = dw * 0.85;
      let bh = bw / ratio;
      if (bh > dh * 0.85) {
        bh = dh * 0.85;
        bw = bh * ratio;
      }
      boxRef.current = {
        x: Math.round((dw - bw) / 2),
        y: Math.round((dh - bh) / 2),
        w: Math.round(bw),
        h: Math.round(bh),
      };
    }
    drawCanvas();
  };

  const resetFull = () => {
    const { dw, dh } = dimsRef.current;
    boxRef.current = { x: 0, y: 0, w: dw, h: dh };
    setAspect('free');
    drawCanvas();
  };

  const getPointerPos = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  const handlePointerDown = (clientX: number, clientY: number) => {
    const p = getPointerPos(clientX, clientY);
    const b = boxRef.current;
    const handleRadius = 16;
    let mode: DragMode = null;

    if (Math.hypot(p.x - b.x, p.y - b.y) <= handleRadius) mode = 'nw';
    else if (Math.hypot(p.x - (b.x + b.w), p.y - b.y) <= handleRadius) mode = 'ne';
    else if (Math.hypot(p.x - b.x, p.y - (b.y + b.h)) <= handleRadius) mode = 'sw';
    else if (Math.hypot(p.x - (b.x + b.w), p.y - (b.y + b.h)) <= handleRadius) mode = 'se';
    else if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) mode = 'move';
    else {
      mode = 'se';
      boxRef.current = { x: p.x, y: p.y, w: 20, h: 20 };
    }

    dragRef.current = {
      mode,
      startX: p.x,
      startY: p.y,
      startBox: { ...boxRef.current },
    };
  };

  const handlePointerMove = (clientX: number, clientY: number) => {
    const d = dragRef.current;
    if (!d.mode) return;
    const p = getPointerPos(clientX, clientY);
    const dx = p.x - d.startX;
    const dy = p.y - d.startY;
    const sb = d.startBox;
    const { dw: maxW, dh: maxH } = dimsRef.current;
    const minSize = 24;

    let { x, y, w, h } = sb;
    const mode = d.mode;

    if (mode === 'move') {
      x = Math.max(0, Math.min(maxW - w, sb.x + dx));
      y = Math.max(0, Math.min(maxH - h, sb.y + dy));
    } else {
      if (mode.includes('e')) {
        w = Math.max(minSize, Math.min(maxW - sb.x, sb.w + dx));
      }
      if (mode.includes('s')) {
        h = Math.max(minSize, Math.min(maxH - sb.y, sb.h + dy));
      }
      if (mode.includes('w')) {
        const newX = Math.max(0, Math.min(sb.x + sb.w - minSize, sb.x + dx));
        w = sb.w + (sb.x - newX);
        x = newX;
      }
      if (mode.includes('n')) {
        const newY = Math.max(0, Math.min(sb.y + sb.h - minSize, sb.y + dy));
        h = sb.h + (sb.y - newY);
        y = newY;
      }

      if (aspect !== 'free') {
        const ratio = aspect === '1:1' ? 1 : aspect === '4:3' ? 4 / 3 : 16 / 9;
        h = Math.min(maxH - y, Math.round(w / ratio));
        w = Math.round(h * ratio);
      }
    }

    boxRef.current = { x, y, w, h };
    drawCanvas();
  };

  const handlePointerUp = () => {
    dragRef.current.mode = null;
  };

  useEffect(() => {
    if (!isOpen) return;
    const onWinMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
    const onWinTouchMove = (e: TouchEvent) => {
      if (dragRef.current.mode && e.touches[0]) {
        e.preventDefault();
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onWinUp = () => handlePointerUp();

    window.addEventListener('mousemove', onWinMouseMove);
    window.addEventListener('mouseup', onWinUp);
    window.addEventListener('touchmove', onWinTouchMove, { passive: false });
    window.addEventListener('touchend', onWinUp);
    return () => {
      window.removeEventListener('mousemove', onWinMouseMove);
      window.removeEventListener('mouseup', onWinUp);
      window.removeEventListener('touchmove', onWinTouchMove);
      window.removeEventListener('touchend', onWinUp);
    };
  });

  if (!isOpen) return null;

  const handleApplyCrop = () => {
    const img = imgRef.current;
    const { dw, dh } = dimsRef.current;
    const b = boxRef.current;
    if (img && dw > 0 && dh > 0) {
      const scaleX = img.width / dw;
      const scaleY = img.height / dh;
      const sx = Math.max(0, Math.round(b.x * scaleX));
      const sy = Math.max(0, Math.round(b.y * scaleY));
      const sw = Math.max(10, Math.round(b.w * scaleX));
      const sh = Math.max(10, Math.round(b.h * scaleY));

      const outCanvas = document.createElement('canvas');
      const maxDim = 960;
      let outW = sw;
      let outH = sh;
      if (outW > maxDim || outH > maxDim) {
        if (outW > outH) {
          outH = Math.round((outH / outW) * maxDim);
          outW = maxDim;
        } else {
          outW = Math.round((outW / outH) * maxDim);
          outH = maxDim;
        }
      }
      outCanvas.width = outW;
      outCanvas.height = outH;
      const outCtx = outCanvas.getContext('2d');
      if (outCtx) {
        outCtx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
        onApply(outCanvas.toDataURL('image/png'));
      }
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full p-4 sm:p-5 shadow-2xl space-y-3.5">
        <div className="flex items-center justify-between border-b pb-2">
          <div>
            <h3 className="font-bold text-base text-gray-900">
              Potong &amp; Atur Gambar Manual (Crop)
            </h3>
            <p className="text-[11px] text-gray-500">
              Geser kotak seleksi atau tarik sudut kotak untuk memotong bagian gambar yang diinginkan.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-black text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { key: 'free', label: 'Bebas (Manual)' },
              { key: '1:1', label: '1 : 1 (Persegi)' },
              { key: '4:3', label: '4 : 3 (Standar)' },
              { key: '16:9', label: '16 : 9 (Lebar)' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.key}
              type="button"
              onClick={() => applyAspect(btn.key)}
              className={`px-3 py-1.5 rounded text-xs font-bold ${
                aspect === btn.key
                  ? 'bg-[#58852C] text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              {btn.label}
            </button>
          ))}
          <button
            type="button"
            onClick={resetFull}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 px-3 py-1.5 rounded text-xs font-semibold"
          >
            Reset Penuh
          </button>
        </div>

        <div className="bg-gray-900 border border-gray-300 rounded p-2 flex items-center justify-center min-h-[260px] max-h-[380px] overflow-hidden select-none">
          <canvas
            ref={canvasRef}
            onMouseDown={(e) => {
              e.preventDefault();
              handlePointerDown(e.clientX, e.clientY);
            }}
            onTouchStart={(e) => {
              if (e.touches[0]) {
                handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
              }
            }}
            className="max-w-full max-h-[350px] cursor-crosshair touch-none"
          />
        </div>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleApplyCrop}
            className="cbt-green cbt-green-hover text-white px-5 py-2 text-xs font-bold rounded shadow"
          >
            Terapkan Potongan Gambar
          </button>
        </div>
      </div>
    </div>
  );
};

// ==================== 5. QUESTION OVERVIEW GRID MODAL ====================
interface OverviewGridModalProps {
  isOpen: boolean;
  currentSection: number;
  currentIndex: number;
  questions: QuestionItem[];
  isAnsweredFn: (sec: number, idx: number) => boolean;
  onClose: () => void;
  onSelectQuestion: (idx: number) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const OverviewGridModal: React.FC<OverviewGridModalProps> = ({
  isOpen,
  currentSection,
  currentIndex,
  questions,
  isAnsweredFn,
  onClose,
  onSelectQuestion,
  onToast,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-5 shadow-xl">
        <div className="flex items-center justify-between border-b pb-3 mb-4">
          <h3 className="font-bold text-gray-900">Status Pengerjaan Sesi Ini</h3>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 hover:text-black text-lg"
          >
            &times;
          </button>
        </div>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {questions.map((_, i) => {
            const isActive = i === currentIndex;
            const answered = isAnsweredFn(currentSection, i);
            const cls = isActive
              ? 'cbt-active-gray text-white'
              : answered
              ? 'cbt-purple text-white'
              : 'cbt-green text-white';
            const disabled = currentSection === 3 && i < currentIndex;

            return (
              <button
                key={i}
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (
                    currentSection === 3 &&
                    i > currentIndex &&
                    !isAnsweredFn(currentSection, currentIndex)
                  ) {
                    onToast('Wajib menjawab soal saat ini terlebih dahulu!', 'error');
                    return;
                  }
                  onSelectQuestion(i);
                  onClose();
                }}
                className={`py-2 rounded font-bold text-xs ${cls} ${
                  disabled ? 'opacity-50' : ''
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between text-xs text-gray-600 pt-2 border-t">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm cbt-green inline-block" /> Belum Dijawab
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm cbt-purple inline-block" /> Sudah Dijawab
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm cbt-active-gray inline-block" /> Aktif
          </span>
        </div>
      </div>
    </div>
  );
};

// ==================== 6. USER PROFILE MODAL ====================
interface UserProfileModalProps {
  isOpen: boolean;
  account: VvipAccount | null;
  onClose: () => void;
  onOpenVvipLogin: () => void;
  onLogout: () => Promise<void>;
  onDeleteAccount: () => Promise<void>;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  account,
  onClose,
  onOpenVvipLogin,
  onLogout,
  onDeleteAccount,
}) => {
  if (!isOpen) return null;

  const isLogged = Boolean(account && account.jpId);

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full overflow-hidden shadow-2xl border border-purple-200">
        <div className="bg-purple-800 text-white px-5 py-3.5 flex items-center justify-between">
          <h3 className="font-bold text-sm sm:text-base flex items-center gap-2">
            <i className="fas fa-id-card" />
            <span>Profil Akun Peserta</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white text-xl leading-none"
          >
            &times;
          </button>
        </div>

        {!isLogged || !account ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-purple-100 text-purple-700 mx-auto flex items-center justify-center text-3xl">
              <i className="fas fa-user-slash" />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-base">Anda belum login</h4>
              <p className="text-xs text-gray-500 mt-1">
                Silakan login menggunakan ID JP dan Email yang telah terdaftar, atau daftar akun baru.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenVvipLogin();
              }}
              className="w-full bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm shadow transition"
            >
              <i className="fas fa-sign-in-alt mr-1.5" />
              Login (ID JP &amp; Email) / Daftar
            </button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-center space-y-1">
              <div className="text-[11px] font-bold text-purple-700 uppercase">ID JP Aktif</div>
              <div className="text-2xl font-black font-mono text-purple-950 tracking-wider">
                {account.jpId}
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Online
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3.5 text-xs space-y-2 text-gray-800">
              <div className="flex justify-between gap-2 border-b border-gray-200 pb-1.5">
                <span className="text-gray-500">Nama Lengkap:</span>
                <strong className="text-right">{account.fullName || '-'}</strong>
              </div>
              <div className="flex justify-between gap-2 border-b border-gray-200 pb-1.5">
                <span className="text-gray-500">Email:</span>
                <strong className="text-right break-all">{account.email || '-'}</strong>
              </div>
              <div className="flex justify-between gap-2 border-b border-gray-200 pb-1.5">
                <span className="text-gray-500">Negara:</span>
                <strong className="text-right">{account.country || '-'}</strong>
              </div>
              <div className="flex justify-between gap-2 border-b border-gray-200 pb-1.5">
                <span className="text-gray-500">Tanggal Lahir:</span>
                <strong className="text-right">{account.dob || '-'}</strong>
              </div>
              <div className="flex justify-between gap-2 border-b border-gray-200 pb-1.5">
                <span className="text-gray-500">Jenis Kelamin:</span>
                <strong className="text-right">{account.gender || '-'}</strong>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-gray-500">Alamat Sesuai KTP:</span>
                <strong className="text-gray-900">{account.address || '-'}</strong>
              </div>
            </div>

            <div className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-2.5 text-center font-medium">
              <i className="fas fa-camera mr-1" />
              Screenshot halaman ini untuk mengamankan ID JP dan email Anda apabila lupa.
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={onLogout}
                className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition"
              >
                <i className="fas fa-sign-out-alt" /> Logout
              </button>
              <button
                type="button"
                onClick={onDeleteAccount}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-lg text-xs flex items-center justify-center gap-1.5 transition"
              >
                <i className="fas fa-trash-alt" /> Hapus Akun
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== 7. LIVE CAMERA MODAL ====================
interface LiveCameraModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCapture: (photoDataUrl: string) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const LiveCameraModal: React.FC<LiveCameraModalProps> = ({
  isOpen,
  onClose,
  onCapture,
  onToast,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    if (!isOpen) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
      return;
    }

    let cancelled = false;
    navigator.mediaDevices
      .getUserMedia({
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 760 } },
        audio: false,
      })
      .then((stream) => {
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      })
      .catch(() => {
        if (!cancelled) {
          onClose();
          onToast(
            'Tidak dapat mengakses kamera perangkat. Pastikan izin kamera diaktifkan.',
            'error'
          );
        }
      });

    return () => {
      cancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, [isOpen, onClose, onToast]);

  if (!isOpen) return null;

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) {
      onToast('Kamera belum siap, tunggu sebentar lalu coba lagi.', 'error');
      return;
    }

    const targetRatio = 44 / 52;
    const vw = video.videoWidth;
    const vh = video.videoHeight;
    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;

    if (vw / vh > targetRatio) {
      sw = Math.round(vh * targetRatio);
      sx = Math.round((vw - sw) / 2);
    } else {
      sh = Math.round(vw / targetRatio);
      sy = Math.round((vh - sh) / 2);
    }

    canvas.width = 440;
    canvas.height = 520;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, 440, 520);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
      onCapture(dataUrl);
      onClose();
      onToast(
        'Foto berhasil diambil & terdaftar! Anda sekarang dapat menekan Start Test.',
        'success'
      );
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-300">
        <div className="bg-gray-900 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold">
            <i className="fas fa-camera text-purple-400" />
            <span>Kamera Verifikasi Sertifikat</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-300 hover:text-white text-xl leading-none"
          >
            &times;
          </button>
        </div>
        <div className="p-4 space-y-4 text-center">
          <p className="text-xs text-gray-600">
            Posisikan wajah/objek Anda di dalam bingkai vertikal sesuai ukuran foto sertifikat, lalu tekan tombol <strong>Ambil Foto</strong>.
          </p>
          <div className="relative w-56 h-64 mx-auto bg-black rounded-lg overflow-hidden border-2 border-purple-600 shadow-inner flex items-center justify-center">
            <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            <canvas ref={canvasRef} className="hidden" />
          </div>
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-gray-300 rounded-lg text-xs font-semibold text-gray-700 hover:bg-gray-100"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleCapture}
              className="bg-purple-700 hover:bg-purple-800 text-white font-bold px-6 py-2.5 rounded-lg text-xs sm:text-sm shadow flex items-center gap-2"
            >
              <i className="fas fa-camera" />
              <span>Ambil Foto Sekarang</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
