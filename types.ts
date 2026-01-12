
export interface SEOAnalysisResult {
  shortcomings: string[];
  missedKeywords: string[];
  blueOceanKeywords: string[];
  optimizedTitle: {
    text: string;
    score: number;
    explanation: string;
  };
  descriptionOptimization: {
    analysis: string;
    recommendations: string[];
    optimizedDraft: string;
  };
  spamKeywordsTitle: {
    text: string;
  };
  sources: {
    uri: string;
    title: string;
  }[];
}

export interface AnalysisHistory {
  id: string;
  userTitle: string;
  userDescription: string;
  result: SEOAnalysisResult;
  timestamp: number;
}
