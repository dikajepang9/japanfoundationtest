export type HomeLanguageCode =
  | 'ja'
  | 'en'
  | 'id'
  | 'zh'
  | 'my'
  | 'ko'
  | 'th'
  | 'vi'
  | 'km'
  | 'mn'
  | 'ne';

export type ViewName = 'home' | 'start' | 'exam' | 'editor' | 'result' | 'certificate';
export type HomeCategoryView = 'root' | 'vvip' | 'free';
export type HomeFolderViewMode = 'active' | 'archived';

export interface QuestionTranslations {
  English?: string;
  Chinese?: string;
  Indonesian?: string;
  Khmer?: string;
  Mongolian?: string;
  Myanmar?: string;
  Nepali?: string;
  Thai?: string;
  [key: string]: string | undefined;
}

export interface QuestionItem {
  id: string;
  section?: number;
  orderIndex?: number;
  questionMode?: 'text_image' | 'image_only';
  text?: string;
  textAlign?: 'left' | 'center' | 'right';
  image?: string;
  imagePosition?: 'top' | 'bottom' | 'left' | 'right';
  imageAlign?: 'left' | 'center' | 'right';
  imageWidth?: number;
  audio?: string;
  audioName?: string;
  audioChunkCount?: number;
  ttsScript?: string;
  optionCount?: number;
  optionType?: 'text' | 'image';
  options?: string[];
  correctIndex?: number;
  hasSecondSubQ?: boolean;
  subQ2Text?: string;
  subQ2OptionCount?: number;
  subQ2OptionType?: 'text' | 'image';
  subQ2Options?: string[];
  subQ2CorrectIndex?: number;
  meaning?: string;
  explanation?: string;
  subQ2Meaning?: string;
  subQ2Explanation?: string;
  translations?: QuestionTranslations;
  translationsSub2?: QuestionTranslations;
}

export interface FolderSections {
  1: QuestionItem[];
  2: QuestionItem[];
  3: QuestionItem[];
  4: QuestionItem[];
  [key: number]: QuestionItem[];
}

export interface JftFolder {
  id: string;
  title: string;
  archived: boolean;
  category?: 'vvip' | 'free';
  isFree?: boolean;
  updatedAt?: number;
  sections: FolderSections;
}

export interface VvipAccount {
  id: string;
  email: string;
  status: 'pending' | 'approved' | 'rejected';
  jpId: string;
  fullName: string;
  country: string;
  dob: string;
  gender: string;
  address: string;
  registeredAt: number;
  approvedAt?: number | null;
  online: boolean;
  lastSeen: number;
}

export interface ExamAnswerEntry {
  sub1?: number;
  sub2?: number;
}

export interface SectionStat {
  name: string;
  correct: number;
  total: number;
  pct: number;
}

export interface ReviewItem {
  sec: number;
  num: number;
  subLabel: string;
  text: string;
  image: string;
  options: string[];
  optionType: 'text' | 'image';
  userChoice?: number;
  correctChoice: number;
  isCorrect: boolean;
  meaning: string;
  explanation: string;
  letters: string[];
}

export interface ResultSummary {
  scaledScore: number;
  assessmentLevel: string;
  totalCorrect: number;
  totalWrong: number;
  totalQuestions: number;
  timeSpentFormatted: string;
  secStats: Record<number, SectionStat>;
  reviewItems: ReviewItem[];
  regNumber: string;
  testDate: string;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'info' | 'success' | 'error';
}
