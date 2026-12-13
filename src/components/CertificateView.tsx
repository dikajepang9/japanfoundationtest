import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { ResultSummary, VvipAccount } from '../types/jft';

interface CertificateViewProps {
  candidateName: string;
  examPhoto: string;
  account: VvipAccount | null;
  summary: ResultSummary;
  onBackToResult: () => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({
  candidateName,
  examPhoto,
  account,
  summary,
  onBackToResult,
  onToast,
}) => {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const score = Math.max(10, Math.min(250, summary.scaledScore));
  const scorePercentPos = ((score - 10) / 240) * 100;
  const formattedDob = account?.dob ? account.dob.replace(/-/g, '/') : '-';
  const formattedSex =
    account?.gender === 'Laki-laki'
      ? 'MALE'
      : account?.gender === 'Perempuan'
      ? 'FEMALE'
      : account?.gender || '-';
  const displayCandidate = (account?.fullName || candidateName || 'CANDIDATE').toUpperCase();
  const nationality = (account?.country || 'INDONESIA').toUpperCase();
  const testLocation = (account?.address || account?.country || 'JAKARTA').toUpperCase();

  const handleDownloadImage = async () => {
    if (!sheetRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(sheetRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const dateStr = summary.testDate.replace(/\//g, '-');
      const fileName = `JFT-Basic_Assessment_Result_${dateStr}.png`;
      const link = document.createElement('a');
      link.download = fileName;
      link.href = imgData;
      document.body.appendChild(link);
      link.click();
      link.remove();
      onToast(`Gambar "${fileName}" berhasil diunduh ke perangkat!`, 'success');
    } catch (err) {
      console.error('Certificate image export error:', err);
      onToast('Gagal mengunduh gambar sertifikat.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!sheetRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(sheetRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });
      const imgData = canvas.toDataURL('image/png');
      const dateStr = summary.testDate.replace(/\//g, '-');
      const fileName = `JFT-Basic_Assessment_Result_${dateStr}.pdf`;

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 8;
      const maxW = pageWidth - margin * 2;
      const maxH = pageHeight - margin * 2;

      let renderW = maxW;
      let renderH = (canvas.height * renderW) / canvas.width;
      if (renderH > maxH) {
        renderH = maxH;
        renderW = (canvas.width * renderH) / canvas.height;
      }

      const offsetX = (pageWidth - renderW) / 2;
      pdf.addImage(imgData, 'PNG', offsetX, margin, renderW, renderH);
      pdf.save(fileName);
      onToast(`File PDF "${fileName}" berhasil diunduh!`, 'success');
    } catch (err) {
      console.error('Certificate PDF export error:', err);
      onToast('Gagal mengunduh PDF sertifikat.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const sectionLabels = [
    { sec: 1, jp: '文字と語彙', en: 'Script and Vocabulary' },
    { sec: 2, jp: '会話と表現', en: 'Conversation and Expression' },
    { sec: 3, jp: '聴解', en: 'Listening Comprehension' },
    { sec: 4, jp: '読解', en: 'Reading Comprehension' },
  ];

  return (
    <div className="flex-1 flex flex-col bg-gray-200 min-h-screen">
      <header className="bg-gray-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30 shadow print:hidden">
        <button
          type="button"
          onClick={onBackToResult}
          className="bg-gray-800 hover:bg-gray-700 text-white px-3.5 py-2 rounded text-xs font-semibold flex items-center gap-2 transition"
        >
          <i className="fas fa-arrow-left" />
          <span>Kembali ke Halaman Score</span>
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={exporting}
            onClick={handleDownloadImage}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-3.5 py-2 rounded text-xs sm:text-sm shadow flex items-center gap-2 transition"
          >
            <i className="fas fa-file-image" />
            <span>Download Gambar (PNG)</span>
          </button>
          <button
            type="button"
            disabled={exporting}
            onClick={handleDownloadPDF}
            className="cbt-green cbt-green-hover disabled:opacity-60 text-white font-bold px-4 py-2 rounded text-xs sm:text-sm shadow flex items-center gap-2 transition"
          >
            <i className="fas fa-file-pdf" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-3 sm:p-8 flex justify-center items-start">
        <div
          ref={sheetRef}
          className="bg-white w-full max-w-[794px] shadow-xl border border-gray-300 p-6 sm:p-12 text-gray-900 space-y-6"
        >
          {/* Top Logos Header */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <svg viewBox="0 0 210 56" className="h-10 sm:h-12 w-auto" aria-label="JFT-Basic">
                <text
                  x="0"
                  y="34"
                  fontFamily="'Inter', sans-serif"
                  fontWeight="900"
                  fontSize="31"
                  letterSpacing="0.5"
                  fill="#111827"
                >
                  JFT-Bas
                </text>
                <rect x="139" y="13" width="6" height="21" fill="#111827" />
                <circle cx="142" cy="6" r="4" fill="none" stroke="#7C3AED" strokeWidth="2.4" />
                <path d="M142 2 A4 4 0 0 1 146 6" fill="none" stroke="#16A34A" strokeWidth="2.4" />
                <path d="M146 6 A4 4 0 0 1 142 10" fill="none" stroke="#E11D48" strokeWidth="2.4" />
                <text x="150" y="34" fontFamily="'Inter', sans-serif" fontWeight="900" fontSize="31" fill="#111827">
                  c
                </text>
                <text
                  x="1"
                  y="49"
                  fontFamily="'Noto Sans JP', sans-serif"
                  fontWeight="700"
                  fontSize="9.5"
                  letterSpacing="0.8"
                  fill="#374151"
                >
                  国際交流基金 日本語基礎テスト
                </text>
              </svg>
            </div>

            <div>
              <svg viewBox="0 0 280 54" className="h-9 sm:h-11 w-auto" aria-label="JAPAN FOUNDATION">
                <text
                  x="0"
                  y="37"
                  fontFamily="'Inter', sans-serif"
                  fontWeight="700"
                  fontSize="16.5"
                  letterSpacing="-0.4"
                  fill="#4B5563"
                >
                  JAPANFOUNDATION
                </text>
                <g transform="translate(154, 4) scale(0.65)">
                  <path d="M24 38 C10 18, 28 2, 34 22 C36 29, 30 35, 24 38 Z" fill="#7C3AED" />
                  <path d="M24 38 C36 10, 56 14, 44 32 C38 40, 30 39, 24 38 Z" fill="#8B5CF6" />
                  <path d="M24 38 C6 34, 2 52, 18 54 C24 55, 25 45, 24 38 Z" fill="#6D28D9" />
                  <path d="M24 38 C32 42, 42 58, 28 64 C20 67, 21 48, 24 38 Z" fill="#7C3AED" />
                </g>
                <text
                  x="195"
                  y="37"
                  fontFamily="'Noto Sans JP', sans-serif"
                  fontWeight="600"
                  fontSize="14.5"
                  letterSpacing="1"
                  fill="#4B5563"
                >
                  国際交流基金
                </text>
              </svg>
            </div>
          </div>

          <div className="text-center space-y-1 pt-1">
            <h1
              className="text-lg sm:text-2xl font-extrabold tracking-wide text-gray-900"
              style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
            >
              国際交流基金日本語基礎テスト 判定結果通知書
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-gray-800">
              Japan Foundation Test for Basic Japanese Notification of Assessment Results
            </p>
          </div>

          {/* Candidate Photo & Info */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start pt-2">
            <div className="sm:col-span-5 flex justify-center sm:justify-start">
              <div className="w-44 h-52 bg-gray-100 border border-gray-300 flex flex-col items-center justify-center text-center overflow-hidden select-none">
                {examPhoto ? (
                  <img src={examPhoto} alt="Candidate Photo" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-gray-400 text-2xl mb-2">
                      <i className="fas fa-user" />
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1">Candidate Photo</span>
                  </>
                )}
              </div>
            </div>

            <div className="sm:col-span-7 space-y-2.5 text-xs">
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">受験番号</div>
                  <div className="text-[10px] text-gray-600">Registration Number</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900">: {summary.regNumber}</div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">氏名</div>
                  <div className="text-[10px] text-gray-600">Name</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900 uppercase">: {displayCandidate}</div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">国籍</div>
                  <div className="text-[10px] text-gray-600">Nationality</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900 uppercase">: {nationality}</div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">生年月日</div>
                  <div className="text-[10px] text-gray-600">Date of Birth</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900">
                  : {formattedDob} <span className="font-normal text-gray-600">(yyyy/mm/dd)</span>
                </div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">性別</div>
                  <div className="text-[10px] text-gray-600">Sex</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900 uppercase">: {formattedSex}</div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">受験地</div>
                  <div className="text-[10px] text-gray-600">Test Location</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900 uppercase">: {testLocation}</div>
              </div>
              <div className="grid grid-cols-12 items-center">
                <div className="col-span-5">
                  <div className="font-bold text-gray-900">受験日</div>
                  <div className="text-[10px] text-gray-600">Test Date</div>
                </div>
                <div className="col-span-7 font-bold text-gray-900">
                  : {summary.testDate} <span className="font-normal text-gray-600">(yyyy/mm/dd)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Score & Assessment Results Box */}
          <div className="border border-gray-400 p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
              <div className="sm:col-span-6 space-y-4">
                <div className="flex items-center gap-6">
                  <div className="w-32">
                    <div className="text-sm font-bold text-gray-900">総合得点：</div>
                    <div className="text-[11px] text-gray-700">Total Score</div>
                  </div>
                  <div className="text-2xl font-extrabold text-gray-900">{score}</div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-32">
                    <div className="text-sm font-bold text-gray-900">判定結果：</div>
                    <div className="text-[11px] text-gray-700">Assessment Results</div>
                  </div>
                  <div className="text-xl font-extrabold text-gray-900">
                    {summary.assessmentLevel}
                  </div>
                </div>
              </div>
              <div className="sm:col-span-6 space-y-3 text-xs text-gray-800">
                <div>
                  <div className="font-bold">得点範囲：10-250</div>
                  <div className="text-[11px] text-gray-600">Range of Scores</div>
                </div>
                <div>
                  <div className="font-bold">判定基準点 A1: 145, A2.1: 175, A2.2(A2): 200</div>
                  <div className="text-[11px] text-gray-600">Passing Score</div>
                </div>
              </div>
            </div>

            {/* Gradient Score Scale Bar */}
            <div className="pt-4 pb-2">
              <div className="relative w-full">
                <div
                  className="absolute -top-7 -translate-x-1/2 flex flex-col items-center transition-all duration-300"
                  style={{ left: `${scorePercentPos}%` }}
                >
                  <span className="text-xs font-extrabold text-gray-900 leading-none mb-1">
                    {score}
                  </span>
                </div>

                <div
                  className="relative h-3.5 w-full rounded-xs overflow-visible border border-gray-300"
                  style={{
                    background:
                      'linear-gradient(90deg, #fce7f3 0%, #f472b6 35%, #ec4899 56%, #f97316 69%, #eab308 79%, #84cc16 100%)',
                  }}
                >
                  <div className="absolute left-0 -top-1 -bottom-1 w-1 bg-gray-900" />
                  <div className="absolute top-0 bottom-0 w-[1.5px] bg-white/80" style={{ left: '56.25%' }} />
                  <div className="absolute top-0 bottom-0 w-[1.5px] bg-white/80" style={{ left: '68.75%' }} />
                  <div className="absolute top-0 bottom-0 w-[1.5px] bg-white/80" style={{ left: '79.16%' }} />
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-2 border-lime-600 shadow flex items-center justify-center transition-all duration-300"
                    style={{ left: `${scorePercentPos}%` }}
                  >
                    <div className="w-2 h-2 rounded-full bg-lime-600" />
                  </div>
                </div>

                <div className="relative h-9 mt-1.5 text-[11px] font-bold text-gray-900 select-none">
                  <div className="absolute left-0 text-left">10</div>
                  <div className="absolute -translate-x-1/2 text-center leading-tight" style={{ left: '56.25%' }}>
                    <div>145</div>
                    <div>A1</div>
                  </div>
                  <div className="absolute -translate-x-1/2 text-center leading-tight" style={{ left: '68.75%' }}>
                    <div>175</div>
                    <div>A2.1</div>
                  </div>
                  <div className="absolute -translate-x-1/2 text-center leading-tight" style={{ left: '79.16%' }}>
                    <div>200</div>
                    <div>A2.2(A2)</div>
                  </div>
                  <div className="absolute right-0 text-right">250</div>
                </div>
              </div>
            </div>

            {/* Section Percentage Breakdown */}
            <div className="space-y-4 pt-2">
              <div>
                <div className="text-xs sm:text-sm font-bold text-gray-900">セクション毎の正答率：</div>
                <div className="text-[11px] text-gray-700">
                  Percentage of Correct Answers for Each Section
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                {sectionLabels.map((item) => {
                  const pct = Math.max(0, Math.min(100, summary.secStats[item.sec]?.pct || 0));
                  return (
                    <div key={item.sec} className="grid grid-cols-12 items-center gap-3">
                      <div className="col-span-5 sm:col-span-4">
                        <div className="font-bold text-gray-900">{item.jp}</div>
                        <div className="text-[11px] text-gray-700">{item.en}</div>
                      </div>
                      <div className="col-span-7 sm:col-span-8 pt-3">
                        <div className="relative h-3 w-full bg-gray-200 rounded-xs">
                          <div
                            className="h-full bg-gray-300 rounded-xs transition-all duration-300"
                            style={{ width: `${pct}%` }}
                          />
                          <div
                            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-300"
                            style={{ left: `${pct}%` }}
                          >
                            <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[11px] font-bold text-gray-900 whitespace-nowrap">
                              {pct}%
                            </span>
                            <div className="w-4 h-4 rounded-full bg-white border-2 border-lime-600 shadow flex items-center justify-center">
                              <div className="w-1.5 h-1.5 rounded-full bg-lime-600" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
