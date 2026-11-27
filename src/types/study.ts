export interface EllenWhiteInsight {
  workTitle: string;
  chapterAndReference: string;
  keyExcerpt: string;
  commentary: string;
}

export interface PracticalStep {
  area: string;
  action: string;
  whyItMatters: string;
}

export interface ReflectionQuestion {
  id: string;
  question: string;
  meditationPrompt: string;
}

export interface BibleStudy {
  id: string;
  reference: string;
  title: string;
  subtitle: string;
  biblicalText: string;
  historicalContext: string;
  adventistExposition: string[];
  ellenWhiteInsights: EllenWhiteInsight[];
  practicalApplicationSummary: string;
  practicalSteps: PracticalStep[];
  dailyReflectionQuestions: ReflectionQuestion[];
  closingPrayer: string;
  createdAt: string;
}

export interface StudyRequest {
  reference: string;
  customText?: string;
}

export interface BibleBook {
  name: string;
  chapters: number;
  testament: 'AT' | 'NT';
}

export interface CuratedPassage {
  reference: string;
  title: string;
  theme: string;
}

export interface DoctrinalTheme {
  id: string;
  beliefNumber: string;
  title: string;
  keyPassage: string;
  summary: string;
}

export interface EllenWhiteWork {
  id: string;
  title: string;
  originalYear: string;
  scope: string;
  featuredPassage: string;
  description: string;
}
