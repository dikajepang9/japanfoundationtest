import React from 'react';
import { ResultSummary } from '../types/jft';
import { QuestionText } from './QuestionText';

interface ResultViewProps {
  candidateName: string;
  folderTitle: string;
  isFree: boolean;
  summary: ResultSummary;
  onBackHome: () => void;
  onOpenCertificate: () => void;
  onRestartExam: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  candidateName,
  folderTitle,
  isFree,
  summary,
  onBackHome,
  onOpenCertificate,
  onRestartExam,
}) => {
  const { secStats, reviewItems } = summary;
  const points = [
    { label: 'S1: Moji & Goi', pct: secStats[1].pct, x: 90 },
    { label: 'S2: Kaiwa & Hyogen', pct: secStats[2].pct, x: 230 },
    { label: 'S3: Chokai', pct: secStats[3].pct, x: 370 },
    { label: 'S4: Dokkai', pct: secStats[4].pct, x: 510 },
  ];

  const topY = 30;
  const bottomY = 190;
  const heightY = bottomY - topY;
  const coords = points.map((p) => ({
    ...p,
    y: Math.round(bottomY - (p.pct / 100) * heightY),
  }));
  const pathD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaD = `${pathD} L ${coords[coords.length - 1].x} ${bottomY} L ${coords[0].x} ${bottomY} Z`;

  return (
    <div className="flex-1 flex flex-col bg-gray-50 min-h-screen">
      <header className="bg-black text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-bold text-lg">Hasil Evaluasi &amp; Analisis JFT-Basic</h1>
          <p className="text-xs text-gray-400">Japan Foundation Test for Basic Japanese</p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded text-xs font-semibold"
        >
          <i className="fas fa-home mr-1" /> Halaman Utama
        </button>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 space-y-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-200">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#58852C]">
                Laporan Hasil Ujian
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-0.5">{candidateName}</h2>
              <p className="text-sm text-gray-500">
                Paket Soal: <strong>{folderTitle}</strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenCertificate}
                className={
                  isFree
                    ? 'bg-gray-300 hover:bg-gray-400 text-gray-700 px-4 py-2.5 rounded-lg text-xs font-bold shadow-xs flex items-center gap-2 transition'
                    : 'bg-purple-700 hover:bg-purple-800 text-white px-4 py-2.5 rounded-lg text-xs font-bold shadow flex items-center gap-2 transition'
                }
              >
                <i className="fas fa-certificate" />
                <span>Download Sertifikat</span>
              </button>
              <button
                type="button"
                onClick={onRestartExam}
                className="cbt-green cbt-green-hover text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow flex items-center gap-2"
              >
                <i className="fas fa-redo" />
                <span>Mulai Ulang</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
              <div className="text-xs font-semibold text-green-800">Total Skor</div>
              <div className="text-3xl font-extrabold text-[#58852C] mt-1">
                {summary.scaledScore}
              </div>
              <div className="text-[11px] text-green-700 mt-0.5">Skala 250 Poin</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
              <div className="text-xs font-semibold text-blue-800">Jawaban Benar</div>
              <div className="text-3xl font-extrabold text-blue-700 mt-1">
                {summary.totalCorrect}
              </div>
              <div className="text-[11px] text-blue-600 mt-0.5">Soal Tepat</div>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
              <div className="text-xs font-semibold text-red-800">Jawaban Salah</div>
              <div className="text-3xl font-extrabold text-red-600 mt-1">
                {summary.totalWrong}
              </div>
              <div className="text-[11px] text-red-500 mt-0.5">Perlu Evaluasi</div>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 text-center">
              <div className="text-xs font-semibold text-purple-800">Waktu Pengerjaan</div>
              <div className="text-2xl sm:text-3xl font-extrabold text-purple-700 mt-1">
                {summary.timeSpentFormatted}
              </div>
              <div className="text-[11px] text-purple-600 mt-0.5">Menit : Detik</div>
            </div>
          </div>
        </div>

        {/* Performance Curve Chart */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-bold text-gray-800 text-base mb-1">
            Analisis Kurva Performa Per Sesi (%)
          </h3>
          <p className="text-xs text-gray-500 mb-4">
            Grafik kenaikan dan penurunan persentase ketepatan jawaban pada 4 sesi JFT-Basic.
          </p>

          <div className="w-full overflow-x-auto">
            <div className="min-w-[500px] h-64 flex items-center justify-center">
              <svg viewBox="0 0 600 235" className="w-full h-full max-w-2xl">
                <defs>
                  <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#58852C" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#58852C" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {[0, 25, 50, 75, 100].map((val) => {
                  const gy = Math.round(bottomY - (val / 100) * heightY);
                  return (
                    <g key={val}>
                      <line
                        x1="50"
                        y1={gy}
                        x2="555"
                        y2={gy}
                        stroke="#e5e7eb"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                      <text x="40" y={gy + 4} textAnchor="end" fontSize="10" fill="#6b7280">
                        {val}%
                      </text>
                    </g>
                  );
                })}
                <path d={areaD} fill="url(#curveGrad)" />
                <path
                  d={pathD}
                  fill="none"
                  stroke="#58852C"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {coords.map((c) => (
                  <g key={c.label}>
                    <circle
                      cx={c.x}
                      cy={c.y}
                      r="6"
                      fill="#ffffff"
                      stroke="#58852C"
                      strokeWidth="3"
                    />
                    <text
                      x={c.x}
                      y={c.y - 12}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="bold"
                      fill="#111827"
                    >
                      {c.pct}%
                    </text>
                    <text
                      x={c.x}
                      y="216"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight="600"
                      fill="#374151"
                    >
                      {c.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-gray-100">
            {[1, 2, 3, 4].map((s) => {
              const st = secStats[s];
              return (
                <div
                  key={s}
                  className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-center"
                >
                  <div className="text-[11px] font-bold text-gray-500">
                    Sesi {s}: {st.name}
                  </div>
                  <div className="text-xl font-extrabold text-[#58852C] mt-0.5">{st.pct}%</div>
                  <div className="text-[11px] text-gray-500">
                    Benar {st.correct} / {st.total}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detailed Question Review */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="mb-4">
            <h3 className="font-bold text-gray-800 text-base">
              Preview &amp; Pembahasan Jawaban
            </h3>
            <p className="text-xs text-gray-500">
              Soal yang salah ditandai merah, jawaban yang benar ditandai hijau.
            </p>
          </div>

          <div className="space-y-5">
            {reviewItems.map((item, idx) => {
              const userLabel =
                item.userChoice !== undefined
                  ? `${item.letters[item.userChoice]}. ${
                      item.optionType === 'image'
                        ? '[Gambar]'
                        : item.options[item.userChoice] || ''
                    }`
                  : 'Tidak Dijawab';
              const correctLabel = `${item.letters[item.correctChoice]}. ${
                item.optionType === 'image'
                  ? '[Gambar]'
                  : item.options[item.correctChoice] || ''
              }`;

              return (
                <div
                  key={idx}
                  className={`rounded-lg border-2 p-4 ${
                    item.isCorrect
                      ? 'border-green-300 bg-green-50/40'
                      : 'border-red-300 bg-red-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded ${
                        item.isCorrect ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
                      }`}
                    >
                      Sesi {item.sec} • Nomor {item.num}
                      {item.subLabel} — {item.isCorrect ? 'BENAR' : 'SALAH'}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-900 mb-3 whitespace-pre-wrap">
                    <QuestionText text={item.text || ''} allowRedUnderline={item.sec !== 4} />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div
                      className={`p-2.5 rounded border ${
                        item.isCorrect
                          ? 'bg-green-100 border-green-400 text-green-900'
                          : 'bg-red-100 border-red-400 text-red-900'
                      }`}
                    >
                      <strong>Jawaban Anda:</strong> {userLabel}
                    </div>
                    <div className="p-2.5 rounded border bg-green-100 border-green-500 text-green-900">
                      <strong>Jawaban Benar:</strong> {correctLabel}
                    </div>
                  </div>
                  {isFree && (item.meaning || item.explanation) && (
                    <div className="mt-3 pt-3 border-t border-gray-200/80 bg-white/90 rounded-lg p-3.5 text-xs space-y-2 text-gray-800 shadow-2xs">
                      {item.meaning && (
                        <div>
                          <div className="font-bold text-indigo-800 flex items-center gap-1.5 mb-0.5">
                            <i className="fas fa-language" />
                            <span>Arti Soal / Bacaan:</span>
                          </div>
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {item.meaning}
                          </p>
                        </div>
                      )}
                      {item.explanation && (
                        <div>
                          <div className="font-bold text-[#58852C] flex items-center gap-1.5 mb-0.5">
                            <i className="fas fa-lightbulb" />
                            <span>Penjelasan Jawaban Benar ({correctLabel}):</span>
                          </div>
                          <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                            {item.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
};
