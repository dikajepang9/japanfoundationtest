export interface DialogueSegment {
  speaker: 'male' | 'female' | 'neutral';
  text: string;
}

export function parseChokaiDialogueSegments(script: string): DialogueSegment[] {
  const raw = (script || '').trim();
  if (!raw) return [];
  const speakerRegex = /(男|女|男性|女性|店員|客|A|B)\s*[：:]/g;
  const matches = [...raw.matchAll(speakerRegex)];
  if (matches.length === 0) {
    return [{ speaker: 'neutral', text: raw }];
  }
  const segments: DialogueSegment[] = [];
  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const label = m[1];
    const startText = (m.index ?? 0) + m[0].length;
    const endText = i + 1 < matches.length ? (matches[i + 1].index ?? raw.length) : raw.length;
    const lineText = raw.slice(startText, endText).trim();
    if (!lineText) continue;
    const isMale = label === '男' || label === '男性' || label === 'A';
    segments.push({
      speaker: isMale ? 'male' : 'female',
      text: lineText,
    });
  }
  return segments.length > 0 ? segments : [{ speaker: 'neutral', text: raw }];
}

export function pickJapaneseVoiceForSpeaker(
  speaker: 'male' | 'female' | 'neutral'
): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const jaVoices = voices.filter((v) => (v.lang || '').toLowerCase().includes('ja'));
  if (jaVoices.length === 0) return null;

  if (speaker === 'male') {
    const maleMatch = jaVoices.find((v) => /ichiro|keita|otoya|takumi|naoki|male|man|男/i.test(v.name));
    if (maleMatch) return maleMatch;
    return jaVoices[jaVoices.length > 1 ? 1 : 0];
  }
  if (speaker === 'female') {
    const femaleMatch = jaVoices.find((v) => /haruka|ayumi|nanami|kyoko|o-ren|sayaka|female|woman|女/i.test(v.name));
    if (femaleMatch) return femaleMatch;
    return jaVoices[0];
  }
  return jaVoices[0];
}
