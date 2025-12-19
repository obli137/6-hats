
export type HatType = 'white' | 'red' | 'black' | 'yellow' | 'green' | 'blue';

export interface HatConfig {
  type: HatType;
  color: string;
  textColor: string;
  title: string;
  description: string;
  persona: string;
  icon: string;
}

export interface AnalysisResponse {
  hat: HatType;
  content: string;
}

export interface AnalysisHistory {
  id: string;
  timestamp: number;
  problem: string;
  results: AnalysisResponse[];
}

export type AppView = 'home' | 'input' | 'results' | 'history';
