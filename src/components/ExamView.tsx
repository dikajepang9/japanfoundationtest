import React, { useEffect, useRef, useState } from 'react';
import { ExamAnswerEntry, JftFolder, QuestionItem } from '../types/jft';
import { parseChokaiDialogueSegments, pickJapaneseVoiceForSpeaker } from '../utils/chokaiAudio';
import { QuestionText } from './QuestionText';

interface ExamViewProps {
  folder: JftFolder;
  isFree: boolean;
  candidateName: string;
  currentSection: number;
  currentIndex: number;
  timerSeconds: number;
  answers: Record<number, Record<number, ExamAnswerEntry>>;
  flags: Record<number, Record<number, boolean>>;
  audioPlayCounts: Record<string, number>;
  onSelectAnswer: (subNum: 1 | 2, optionIdx: number) => void;
  onToggleFlag: () => void;
  onJumpToQuestion: (index: number) => void;
  onPrevQuestion: () => void;
  onNextQuestion: () => void;
  onPromptFinishSection: () => void;
  onOpenLanguageModal: (slot: 1 | 2) => void;
  onOpenOverviewGrid: () => void;
  onOpenEditor: () => void;
  onIncrementAudioPlay: (audioKey: string) => void;
  onToast: (msg: string, type?: 'info' | 'success' | 'error') => void;
}

export const ExamView: React.FC<ExamViewProps> = ({
  folder,
  isFree,
  candidateName,
  currentSection,
  currentIndex,
  timerSeconds,
  answers,
  flags,
  audioPlayCounts,
  onSelectAnswer,
  onToggleFlag,
  onJumpToQuestion,
  onPrevQuestion,
  onNextQuestion,
  onPromptFinishSection,
  onOpenLanguageModal,
  onOpenOverviewGrid,
  onOpenEditor,
  onIncrementAudioPlay,
  onToast,
}) => {
  const questions = folder.sections[currentSection] || [];
  const q: QuestionItem | undefined = questions[currentIndex];
  const currentAns = answers[currentSection]?.[currentIndex] || {};
  const isFlagged = Boolean(flags[currentSection]?.[currentIndex]);

  const audioKey = `${currentSection}_${currentIndex}`;
  const playedCount = audioPlayCounts[audioKey] || 0;
  const remainingPlays = Math.max(0, 2 - playedCount);

  // Audio / TTS state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [audioVolume, setAudioVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  const ttsStateRef = useRef({
    inProgress: false,
    paused: false,
    restarting: false,
    token: 0,
    activeScript: '',
    segments: [] as ReturnType<typeof parseChokaiDialogueSegments>,
    segIdx: 0,
    charOffset: 0,
    startTime: 0,
    estimatedMs: 0,
  });
  const rafRef = useRef<number | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const stopAllAudio = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const tts = ttsStateRef.current;
    tts.inProgress = false;
    tts.paused = false;
    tts.restarting = false;
    tts.activeScript = '';
    tts.segments = [];
    tts.segIdx = 0;
    tts.charOffset = 0;
    tts.token++;

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setProgressPct(0);
  };

  useEffect(() => {
    stopAllAudio();
    return () => stopAllAudio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSection, currentIndex]);

  const startProgressLoop = (mode: 'html5' | 'tts') => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const tick = () => {
      if (mode === 'html5') {
        const audio = audioRef.current;
        if (audio && !audio.paused && !audio.ended) {
          if (audio.duration && isFinite(audio.duration) && audio.duration > 0) {
            setProgressPct(Math.min(100, Math.max(0, (audio.currentTime / audio.duration) * 100)));
          }
          rafRef.current = requestAnimationFrame(tick);
        }
      } else {
        const tts = ttsStateRef.current;
        if (tts.inProgress && !tts.paused) {
          const elapsed = performance.now() - tts.startTime;
          setProgressPct(
            Math.min(97, Math.max(0, (elapsed / Math.max(1000, tts.estimatedMs)) * 100))
          );
          rafRef.current = requestAnimationFrame(tick);
        }
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  const speakTtsSegments = (
    fullScript: string,
    startSegIdx = 0,
    startCharInSeg = 0,
    volOverride?: number,
    mutedOverride?: boolean
  ) => {
    const tts = ttsStateRef.current;
    const segments = parseChokaiDialogueSegments(fullScript);
    tts.activeScript = fullScript;
    tts.segments = segments;
    tts.inProgress = true;
    tts.paused = false;
    tts.restarting = false;
    const myToken = ++tts.token;

    const totalChars = segments.reduce((acc, s) => acc + s.text.length, 0);
    let completedBefore = 0;
    for (let k = 0; k < startSegIdx && k < segments.length; k++) {
      completedBefore += segments[k].text.length;
    }
    completedBefore += startCharInSeg;

    const totalMs = Math.max(3000, totalChars * 175);
    const doneRatio = completedBefore / Math.max(1, totalChars);
    tts.estimatedMs = totalMs;
    tts.startTime = performance.now() - doneRatio * totalMs;

    setIsPlaying(true);
    if (startSegIdx === 0 && startCharInSeg === 0) setProgressPct(2);
    startProgressLoop('tts');

    const effectiveMuted = mutedOverride ?? isMuted;
    const effectiveVol = volOverride ?? audioVolume;

    const playNext = (segIdx: number, charOffsetInSeg: number) => {
      if (myToken !== tts.token) return;
      if (segIdx >= segments.length) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        tts.inProgress = false;
        tts.paused = false;
        tts.activeScript = '';
        tts.segIdx = 0;
        tts.charOffset = 0;
        setIsPlaying(false);
        setProgressPct(100);
        setTimeout(() => {
          if (!ttsStateRef.current.inProgress) setProgressPct(0);
        }, 400);
        return;
      }

      tts.segIdx = segIdx;
      tts.charOffset = charOffsetInSeg;
      const seg = segments[segIdx];
      const textToSpeak = seg.text.slice(charOffsetInSeg);

      if (!textToSpeak.trim()) {
        playNext(segIdx + 1, 0);
        return;
      }

      const utter = new SpeechSynthesisUtterance(textToSpeak);
      utter.lang = 'ja-JP';
      const voice = pickJapaneseVoiceForSpeaker(seg.speaker);
      if (voice) utter.voice = voice;

      if (seg.speaker === 'male') {
        utter.pitch = 0.78;
        utter.rate = 0.9;
      } else if (seg.speaker === 'female') {
        utter.pitch = 1.24;
        utter.rate = 0.95;
      } else {
        utter.pitch = 1.0;
        utter.rate = 0.92;
      }
      utter.volume = effectiveMuted ? 0 : effectiveVol;

      utter.onboundary = (ev) => {
        if (myToken !== tts.token) return;
        if (typeof ev.charIndex === 'number') {
          tts.charOffset = charOffsetInSeg + ev.charIndex;
        }
      };
      utter.onend = () => {
        if (myToken !== tts.token || tts.restarting || tts.paused) return;
        setTimeout(() => {
          if (myToken === tts.token && !tts.restarting && !tts.paused) {
            playNext(segIdx + 1, 0);
          }
        }, 180);
      };
      utter.onerror = () => {
        if (myToken !== tts.token || tts.restarting || tts.paused) return;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        tts.inProgress = false;
        tts.paused = false;
        tts.activeScript = '';
        setIsPlaying(false);
        setProgressPct(0);
      };

      window.speechSynthesis.speak(utter);
    };

    playNext(startSegIdx, startCharInSeg);
  };

  const ensureHtml5Gain = (audio: HTMLAudioElement) => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new AudioCtx();
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
      if (!audio.dataset.gainConnected) {
        const src = audioCtxRef.current.createMediaElementSource(audio);
        const gain = audioCtxRef.current.createGain();
        src.connect(gain);
        gain.connect(audioCtxRef.current.destination);
        gainNodeRef.current = gain;
        audio.dataset.gainConnected = '1';
      }
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = isMuted ? 0 : audioVolume;
      }
    } catch {
      // fallback to native volume
    }
  };

  const handleTogglePlay = () => {
    if (!q) return;

    if (!q.audio && q.ttsScript) {
      if (!('speechSynthesis' in window)) {
        onToast('Browser tidak mendukung pemutar audio.', 'info');
        return;
      }
      const tts = ttsStateRef.current;
      if (tts.inProgress && !tts.paused) {
        tts.paused = true;
        tts.restarting = true;
        tts.token++;
        window.speechSynthesis.cancel();
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        setIsPlaying(false);
        return;
      }
      if (tts.inProgress && tts.paused && tts.activeScript) {
        const resumeSeg = Math.max(0, Math.min(tts.segments.length - 1, tts.segIdx));
        const resumeChar = Math.max(0, tts.charOffset);
        speakTtsSegments(tts.activeScript, resumeSeg, resumeChar);
        return;
      }
      if (playedCount >= 2) {
        onToast('Batas pemutaran audio maksimal 2 kali telah habis.', 'error');
        return;
      }
      onIncrementAudioPlay(audioKey);
      speakTtsSegments(q.ttsScript, 0, 0);
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      onToast('File audio belum tersedia untuk soal ini.', 'info');
      return;
    }

    if (audio.paused) {
      if (audio.currentTime === 0 || audio.ended) {
        if (playedCount >= 2) {
          onToast('Batas pemutaran audio maksimal 2 kali telah habis.', 'error');
          return;
        }
        onIncrementAudioPlay(audioKey);
      }
      ensureHtml5Gain(audio);
      audio.volume = isMuted ? 0 : audioVolume;
      audio.muted = isMuted;
      audio.play().catch((err) => console.warn('Audio play blocked:', err));
      setIsPlaying(true);
      startProgressLoop('html5');
    } else {
      audio.pause();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      setIsPlaying(false);
    }
  };

  const handleVolumeChange = (valStr: string) => {
    const num = Math.max(0, Math.min(100, Number(valStr) || 0));
    const newVol = num / 100;
    const newMuted = num === 0;
    setAudioVolume(newVol);
    setIsMuted(newMuted);

    const audio = audioRef.current;
    if (audio) {
      audio.muted = newMuted;
      audio.volume = newMuted ? 0 : newVol;
      if (gainNodeRef.current) gainNodeRef.current.gain.value = newMuted ? 0 : newVol;
    }
    const tts = ttsStateRef.current;
    if ('speechSynthesis' in window && tts.inProgress && !tts.paused && tts.activeScript) {
      tts.restarting = true;
      tts.token++;
      window.speechSynthesis.cancel();
      const resumeSeg = Math.max(0, Math.min(tts.segments.length - 1, tts.segIdx));
      const resumeChar = Math.max(0, tts.charOffset);
      setTimeout(() => {
        speakTtsSegments(tts.activeScript, resumeSeg, resumeChar, newVol, newMuted);
      }, 35);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    const nextVol = !nextMuted && audioVolume === 0 ? 0.8 : audioVolume;
    setIsMuted(nextMuted);
    if (nextVol !== audioVolume) setAudioVolume(nextVol);

    const audio = audioRef.current;
    if (audio) {
      audio.muted = nextMuted;
      audio.volume = nextMuted ? 0 : nextVol;
      if (gainNodeRef.current) gainNodeRef.current.gain.value = nextMuted ? 0 : nextVol;
    }
    const tts = ttsStateRef.current;
    if ('speechSynthesis' in window && tts.inProgress && !tts.paused && tts.activeScript) {
      tts.restarting = true;
      tts.token++;
      window.speechSynthesis.cancel();
      const resumeSeg = Math.max(0, Math.min(tts.segments.length - 1, tts.segIdx));
      const resumeChar = Math.max(0, tts.charOffset);
      setTimeout(() => {
        speakTtsSegments(tts.activeScript, resumeSeg, resumeChar, nextVol, nextMuted);
      }, 35);
    }
  };

  const isQuestionAnswered = (idx: number) => {
    const item = questions[idx];
    if (!item) return false;
    const a = answers[currentSection]?.[idx];
    if (!a) return false;
    if (currentSection === 3 && item.hasSecondSubQ) {
      return a.sub1 !== undefined && a.sub2 !== undefined;
    }
    return a.sub1 !== undefined;
  };

  const formatTimer = (sec: number) => {
    const s = Math.max(0, sec);
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const rem = String(s % 60).padStart(2, '0');
    return `${h}:${m}:${rem}`;
  };

  const getTextAlignClass = (align?: string) => {
    if (align === 'center') return 'text-center';
    if (align === 'right') return 'text-right';
    return 'text-left';
  };

  const renderProtectedImage = (src: string, widthPct = 70, align = 'center') => {
    const justifyClass =
      align === 'left' ? 'justify-start' : align === 'right' ? 'justify-end' : 'justify-center';
    const clampedW = Math.max(20, Math.min(100, Number(widthPct) || 70));
    return (
      <div className={`w-full flex ${justifyClass}`}>
        <div
          className="exam-protected-img-wrap"
          style={{ width: `${clampedW}%` }}
          onContextMenu={(e) => e.preventDefault()}
          onDragStart={(e) => e.preventDefault()}
        >
          <img
            src={src}
            alt=""
            draggable={false}
            className="w-full h-auto object-contain block"
            onContextMenu={(e) => e.preventDefault()}
            onDragStart={(e) => e.preventDefault()}
          />
          <div className="exam-protected-shield" onContextMenu={(e) => e.preventDefault()} />
        </div>
      </div>
    );
  };

  const renderFormattedQuestionBlock = (
    item: QuestionItem,
    styleType: 'card' | 'banner'
  ) => {
    const mode = item.questionMode || 'text_image';
    const hasText = mode !== 'image_only' && (item.text || '').trim() !== '';
    const hasImage = Boolean(item.image);
    const imgPos = item.imagePosition || 'bottom';
    const imgAlign = item.imageAlign || 'center';
    const imgWidth = Math.max(20, Math.min(100, Number(item.imageWidth) || 65));
    const textAlignClass = getTextAlignClass(item.textAlign || 'left');
    const enableRedUnderline = styleType !== 'banner';

    if (mode === 'image_only' || (!hasText && hasImage)) {
      return (
        <div className="w-full py-1">
          {hasImage && item.image ? renderProtectedImage(item.image, imgWidth, imgAlign) : null}
        </div>
      );
    }

    const textNode =
      styleType === 'banner' ? (
        <div
          className={`w-full flex ${
            item.textAlign === 'center'
              ? 'justify-center'
              : item.textAlign === 'right'
              ? 'justify-end'
              : 'justify-start'
          }`}
        >
          <div
            className={`inline-block w-fit max-w-full bg-[#E6F7FA] px-4 py-2.5 text-sm sm:text-base font-bold text-gray-900 rounded-xs whitespace-pre-wrap break-words leading-relaxed ${textAlignClass}`}
          >
            <QuestionText text={item.text || ''} allowRedUnderline={false} />
          </div>
        </div>
      ) : (
        <div
          className={`text-base sm:text-lg font-medium text-gray-900 whitespace-pre-wrap break-words leading-relaxed ${textAlignClass}`}
        >
          <QuestionText text={item.text || ''} allowRedUnderline={enableRedUnderline} />
        </div>
      );

    if (!hasImage || !item.image) {
      return styleType === 'card' ? (
        <div className="bg-[#F8FAFC] border border-gray-200 rounded p-5 sm:p-6 shadow-xs">
          {textNode}
        </div>
      ) : (
        textNode
      );
    }

    if (imgPos === 'left' || imgPos === 'right') {
      const containerClass =
        styleType === 'card'
          ? 'bg-[#F8FAFC] border border-gray-200 rounded p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-center gap-5'
          : 'flex flex-col sm:flex-row items-start gap-5';
      const imgSide = (
        <div className="w-full sm:shrink-0" style={{ maxWidth: `${imgWidth}%` }}>
          {renderProtectedImage(item.image, 100, imgAlign)}
        </div>
      );
      const txtSide = <div className="flex-1 w-full">{textNode}</div>;
      return (
        <div className={containerClass}>
          {imgPos === 'left' ? (
            <>
              {imgSide}
              {txtSide}
            </>
          ) : (
            <>
              {txtSide}
              {imgSide}
            </>
          )}
        </div>
      );
    }

    const containerClass =
      styleType === 'card'
        ? 'bg-[#F8FAFC] border border-gray-200 rounded p-5 sm:p-6 shadow-xs space-y-4'
        : 'space-y-4';
    const imgBlock = renderProtectedImage(item.image, imgWidth, imgAlign);
    return (
      <div className={containerClass}>
        {imgPos === 'top' ? (
          <>
            {imgBlock}
            {textNode}
          </>
        ) : (
          <>
            {textNode}
            {imgBlock}
          </>
        )}
      </div>
    );
  };

  const renderOptionsBlock = (
    item: QuestionItem,
    subNum: 1 | 2,
    selectedIdx?: number
  ) => {
    const isSub2 = subNum === 2;
    const optCount = isSub2 ? item.subQ2OptionCount || 3 : item.optionCount || 3;
    const optType = isSub2 ? item.subQ2OptionType || 'text' : item.optionType || 'text';
    const optionsArr = isSub2 ? item.subQ2Options || [] : item.options || [];
    const letters = ['A', 'B', 'C', 'D'];

    if (optType === 'image') {
      return (
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-2">
          {Array.from({ length: optCount }).map((_, i) => {
            const imgSrc = optionsArr[i] || '';
            const isSelected = selectedIdx === i;
            return (
              <button
                key={i}
                type="button"
                onClick={() => onSelectAnswer(subNum, i)}
                onContextMenu={(e) => e.preventDefault()}
                className={`option-box p-3 flex flex-col items-center justify-center min-h-[140px] relative select-none ${
                  isSelected ? 'selected' : ''
                }`}
              >
                <span className="absolute top-1.5 left-2 text-xs font-bold text-gray-700 z-20">
                  {letters[i]}
                </span>
                {imgSrc ? (
                  <div className="exam-protected-img-wrap w-full flex justify-center">
                    <img
                      src={imgSrc}
                      alt={`Opsi ${letters[i]}`}
                      draggable={false}
                      className="max-h-28 max-w-full object-contain"
                    />
                    <div className="exam-protected-shield" />
                  </div>
                ) : (
                  <span className="text-xs text-gray-400">Gambar {letters[i]}</span>
                )}
              </button>
            );
          })}
        </div>
      );
    }

    return (
      <div className="space-y-3 max-w-md mx-auto pt-2">
        {Array.from({ length: optCount }).map((_, i) => {
          const textVal = optionsArr[i] || `Opsi ${letters[i]}`;
          const isSelected = selectedIdx === i;
          return (
            <div key={i} className="flex items-center gap-4">
              <span className="font-bold text-sm text-gray-800 w-4 text-center shrink-0">
                {letters[i]}
              </span>
              <button
                type="button"
                onClick={() => onSelectAnswer(subNum, i)}
                className={`option-box flex-1 text-left px-4 py-3 text-sm sm:text-base font-medium text-gray-900 whitespace-pre-wrap ${
                  isSelected ? 'selected' : ''
                }`}
              >
                {textVal}
              </button>
            </div>
          );
        })}
      </div>
    );
  };

  const volPercent = isMuted ? 0 : Math.round(audioVolume * 100);

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* Top Black Header */}
      <header className="bg-black text-white px-3 sm:px-5 py-2 flex items-center justify-between shrink-0">
        <div className="text-xs sm:text-sm font-semibold leading-snug">
          <div>Page: {currentIndex + 1}</div>
          <div>Section: {currentSection}</div>
        </div>

        <div className="text-center">
          <div className="text-[11px] sm:text-xs text-gray-300 flex items-center justify-center gap-1">
            <i className="far fa-clock" />
            <span>Total Test Time Remaining</span>
          </div>
          <div className="text-lg sm:text-xl font-bold tracking-wider font-mono">
            {formatTimer(timerSeconds)}
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={onPromptFinishSection}
            className="bg-[#F3D878] hover:bg-[#ebd065] text-black font-bold text-xs sm:text-sm px-3 sm:px-4 py-2 rounded shadow transition"
          >
            Finish Section
          </button>
        </div>
      </header>

      {/* Sub-header Green Bar */}
      <div className="cbt-green text-white px-3 sm:px-5 py-1.5 flex items-center justify-between text-xs sm:text-sm font-medium shrink-0">
        <div className="truncate">Test: Japan Foundation Test For Basic: Japanese</div>
        <div className="truncate ml-2">
          Candidate: <span className="font-bold">{candidateName}</span>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden bg-white">
        {/* Left Sidebar */}
        <aside className="w-28 sm:w-32 bg-white border-r border-gray-200 flex flex-col overflow-y-auto py-3 px-2 shrink-0">
          {(currentSection === 3 || currentSection === 4) && (
            <div className="mb-3 space-y-2">
              <button
                type="button"
                onClick={() => onOpenLanguageModal(1)}
                className="prometric-lang-btn w-full py-1.5 px-1.5 flex items-center justify-between gap-1 text-left shadow-2xs"
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <svg
                    viewBox="0 0 24 18"
                    className="w-4 h-3.5 shrink-0 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <rect x="1.5" y="1.5" width="21" height="15" rx="1.5" />
                    <circle cx="7.5" cy="6.2" r="1.4" fill="currentColor" stroke="none" />
                    <path
                      d="M3.5 14 L9 9.2 L13.2 12.6 L16.2 10 L20.5 14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[11px] leading-[1.15] font-medium text-gray-900">
                    Your
                    <br />
                    Language 1
                  </span>
                </span>
                <svg
                  viewBox="0 0 16 16"
                  className="w-3.5 h-3.5 shrink-0 text-gray-800"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M6.5 3.5 H3.5 V12.5 H12.5 V9.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.5 3.5 H12.5 V6.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12.5 3.5 L7.5 8.5" strokeLinecap="round" />
                </svg>
              </button>

              {currentSection === 3 && (
                <button
                  type="button"
                  onClick={() => onOpenLanguageModal(2)}
                  className="prometric-lang-btn w-full py-1.5 px-1.5 flex items-center justify-between gap-1 text-left shadow-2xs"
                >
                  <span className="flex items-center gap-1.5 min-w-0">
                    <svg
                      viewBox="0 0 24 18"
                      className="w-4 h-3.5 shrink-0 text-gray-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <rect x="1.5" y="1.5" width="21" height="15" rx="1.5" />
                      <circle cx="7.5" cy="6.2" r="1.4" fill="currentColor" stroke="none" />
                      <path
                        d="M3.5 14 L9 9.2 L13.2 12.6 L16.2 10 L20.5 14"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[11px] leading-[1.15] font-medium text-gray-900">
                      Your
                      <br />
                      Language 2
                    </span>
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    className="w-3.5 h-3.5 shrink-0 text-gray-800"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M6.5 3.5 H3.5 V12.5 H12.5 V9.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.5 3.5 H12.5 V6.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12.5 3.5 L7.5 8.5" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>
          )}

          {/* Question Navigation List */}
          <div className="space-y-1.5 flex-1">
            {questions.map((_, i) => {
              const isActive = i === currentIndex;
              const answered = isQuestionAnswered(i);
              const flagged = Boolean(flags[currentSection]?.[i]);
              let bgClass = 'cbt-green text-white';
              if (isActive) bgClass = 'cbt-active-gray text-white active-corner-fold';
              else if (answered) bgClass = 'cbt-purple text-white';
              const disabledChokai = currentSection === 3 && i < currentIndex;

              return (
                <div key={i} className="flex items-center gap-1">
                  <div className="w-4 h-7 flex items-center justify-center text-[10px] border border-gray-200 bg-gray-50 rounded-sm shrink-0">
                    {flagged && <i className="fas fa-flag text-red-600" />}
                  </div>
                  <button
                    type="button"
                    disabled={disabledChokai}
                    onClick={() => onJumpToQuestion(i)}
                    className={`flex-1 h-7 rounded-sm font-bold text-xs shadow-sm transition ${bgClass} ${
                      disabledChokai ? 'opacity-60 cursor-not-allowed' : ''
                    }`}
                  >
                    {i + 1}
                  </button>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Center Question Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 flex flex-col items-center">
          <div className="w-full max-w-3xl space-y-6 pb-10">
            {!q ? (
              <div className="p-8 text-center text-gray-500">
                Tidak ada soal pada sesi ini. Klik <strong>Finish Section</strong> di pojok kanan atas untuk melanjutkan.
              </div>
            ) : (
              <>
                {(currentSection === 1 || currentSection === 2) && (
                  <>
                    {renderFormattedQuestionBlock(q, 'card')}
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => onOpenLanguageModal(1)}
                        className="prometric-lang-btn text-xs sm:text-[13px] font-medium px-3.5 py-2 flex items-center gap-2.5 shadow-2xs"
                      >
                        <svg
                          viewBox="0 0 24 18"
                          className="w-4 h-3.5 shrink-0 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        >
                          <rect x="1.5" y="1.5" width="21" height="15" rx="1.5" />
                          <circle cx="7.5" cy="6.2" r="1.4" fill="currentColor" stroke="none" />
                          <path
                            d="M3.5 14 L9 9.2 L13.2 12.6 L16.2 10 L20.5 14"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>Your Language</span>
                        <svg
                          viewBox="0 0 16 16"
                          className="w-3.5 h-3.5 shrink-0 text-gray-800"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        >
                          <path d="M6.5 3.5 H3.5 V12.5 H12.5 V9.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M9.5 3.5 H12.5 V6.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M12.5 3.5 L7.5 8.5" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    {renderOptionsBlock(q, 1, currentAns.sub1)}
                  </>
                )}

                {currentSection === 3 && (
                  <>
                    {(q.imagePosition || 'bottom') === 'top' &&
                      q.image &&
                      renderProtectedImage(q.image, q.imageWidth || 65, q.imageAlign || 'left')}

                    {(q.questionMode || 'text_image') !== 'image_only' &&
                      (q.text || '').trim() !== '' && (
                        <div
                          className={`w-full flex ${
                            q.textAlign === 'center'
                              ? 'justify-center'
                              : q.textAlign === 'right'
                              ? 'justify-end'
                              : 'justify-start'
                          }`}
                        >
                          <div
                            className={`inline-block w-fit max-w-full bg-[#E6F7FA] px-4 py-2.5 text-sm sm:text-base font-bold text-gray-900 rounded-xs whitespace-pre-wrap break-words leading-relaxed ${getTextAlignClass(
                              q.textAlign || 'left'
                            )}`}
                          >
                            {q.text}
                          </div>
                        </div>
                      )}

                    {/* Chokai Audio Player */}
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5 max-w-xl">
                        <div className="bg-[#2B2B2B] text-white px-3 py-2 rounded-xs flex items-center gap-3 flex-1 min-w-[230px] shadow">
                          <button
                            type="button"
                            disabled={remainingPlays === 0 && !isPlaying}
                            onClick={handleTogglePlay}
                            className="text-white hover:text-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed text-sm w-6 h-6 flex items-center justify-center"
                          >
                            <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`} />
                          </button>
                          <div className="flex-1 bg-gray-600 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-white h-full transition-all"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                              remainingPlays > 0
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                                : 'bg-red-500/20 text-red-300 border border-red-400/40'
                            }`}
                          >
                            Sisa Putar: {remainingPlays}/2x
                          </span>
                        </div>

                        <div className="bg-[#2B2B2B] text-white px-3 py-2 rounded-xs flex items-center gap-2 shadow">
                          <button
                            type="button"
                            onClick={handleToggleMute}
                            title="Mute / Unmute"
                            className="text-white hover:text-gray-300 text-xs w-5 text-center"
                          >
                            <i
                              className={`fas ${
                                isMuted || volPercent === 0
                                  ? 'fa-volume-mute text-red-400'
                                  : volPercent < 50
                                  ? 'fa-volume-down'
                                  : 'fa-volume-up'
                              }`}
                            />
                          </button>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={volPercent}
                            onChange={(e) => handleVolumeChange(e.target.value)}
                            className="w-20 sm:w-24 h-1.5 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-white"
                          />
                          <span className="text-[10px] font-mono w-8 text-right">{volPercent}%</span>
                        </div>
                      </div>
                      {q.audio && (
                        <audio
                          ref={audioRef}
                          src={q.audio}
                          className="hidden"
                          onTimeUpdate={() => {
                            const audio = audioRef.current;
                            if (audio && audio.duration && isFinite(audio.duration) && audio.duration > 0) {
                              setProgressPct(Math.min(100, (audio.currentTime / audio.duration) * 100));
                            }
                          }}
                          onEnded={() => {
                            if (rafRef.current) cancelAnimationFrame(rafRef.current);
                            setIsPlaying(false);
                            setProgressPct(100);
                            setTimeout(() => setProgressPct(0), 400);
                          }}
                        />
                      )}
                    </div>

                    {(q.imagePosition || 'bottom') !== 'top' &&
                      q.image &&
                      renderProtectedImage(q.image, q.imageWidth || 65, q.imageAlign || 'left')}

                    {renderOptionsBlock(q, 1, currentAns.sub1)}

                    {q.hasSecondSubQ && (
                      <>
                        <div
                          className={`w-full flex ${
                            q.textAlign === 'center'
                              ? 'justify-center'
                              : q.textAlign === 'right'
                              ? 'justify-end'
                              : 'justify-start'
                          } mt-6`}
                        >
                          <div
                            className={`inline-block w-fit max-w-full bg-[#E6F7FA] px-4 py-2.5 text-sm sm:text-base font-bold text-gray-900 rounded-xs whitespace-pre-wrap break-words leading-relaxed ${getTextAlignClass(
                              q.textAlign || 'left'
                            )}`}
                          >
                            {q.subQ2Text || 'Pertanyaan 2'}
                          </div>
                        </div>
                        {renderOptionsBlock(q, 2, currentAns.sub2)}
                      </>
                    )}
                  </>
                )}

                {currentSection === 4 && (
                  <>
                    {renderFormattedQuestionBlock(q, 'banner')}
                    {renderOptionsBlock(q, 1, currentAns.sub1)}
                    {q.hasSecondSubQ && (
                      <>
                        <div
                          className={`w-full flex ${
                            q.textAlign === 'center'
                              ? 'justify-center'
                              : q.textAlign === 'right'
                              ? 'justify-end'
                              : 'justify-start'
                          } mt-6`}
                        >
                          <div
                            className={`inline-block w-fit max-w-full bg-[#E6F7FA] px-4 py-2.5 text-sm sm:text-base font-bold text-gray-900 rounded-xs whitespace-pre-wrap break-words leading-relaxed ${getTextAlignClass(
                              q.textAlign || 'left'
                            )}`}
                          >
                            {q.subQ2Text || 'Pertanyaan 2'}
                          </div>
                        </div>
                        {renderOptionsBlock(q, 2, currentAns.sub2)}
                      </>
                    )}
                  </>
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Bottom Black Footer Bar */}
      <footer className="bg-black text-white px-3 sm:px-5 py-2 border-t-4 border-[#58852C] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4 sm:gap-5">
          {!isFree && (
            <button
              type="button"
              onClick={onOpenEditor}
              title="Pengaturan / Edit Soal (Login Google Admin)"
              className="text-white hover:text-gray-300 text-lg sm:text-xl p-1.5 transition"
            >
              <i className="fas fa-cog" />
            </button>
          )}
          <button
            type="button"
            onClick={onOpenOverviewGrid}
            title="Lihat Semua Nomor Soal"
            className="text-white hover:text-gray-300 text-lg sm:text-xl p-1.5 transition"
          >
            <i className="fas fa-th" />
          </button>
          <button
            type="button"
            onClick={() =>
              onToast(
                'Panduan: Hijau = Belum dijawab, Ungu = Sudah dijawab, Abu-abu = Aktif. Klik ikon Gerigi untuk edit soal.',
                'info'
              )
            }
            title="Bantuan Ujian"
            className="text-white hover:text-gray-300 text-lg sm:text-xl p-1.5 transition"
          >
            <i className="far fa-question-circle" />
          </button>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onToggleFlag}
            title="Tandai Soal (Flag)"
            className="cbt-green cbt-green-hover text-white px-3.5 py-2 rounded font-bold text-sm shadow transition"
          >
            <i className={`fas fa-flag ${isFlagged ? 'text-yellow-300' : ''}`} />
          </button>
          <button
            type="button"
            disabled={currentSection === 3 || currentIndex === 0}
            onClick={onPrevQuestion}
            className="cbt-green cbt-green-hover disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2 rounded font-bold text-xs sm:text-sm shadow transition"
          >
            &lt; Back
          </button>
          <button
            type="button"
            onClick={onNextQuestion}
            className="cbt-green cbt-green-hover disabled:opacity-40 disabled:cursor-not-allowed text-white px-4 py-2 rounded font-bold text-xs sm:text-sm shadow transition"
          >
            Next &gt;
          </button>
        </div>
      </footer>
    </div>
  );
};
