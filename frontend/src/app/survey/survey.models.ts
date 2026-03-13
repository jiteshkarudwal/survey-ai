export interface SurveyQuestion {
  id: string;
  text: string;
  options: string[];
}

export interface SurveySummary {
  id: string;
  created_at: string;
  personality_type: string;
}

export interface SurveySubmission {
  respondent_name: string;
  age?: number;
  answers: {
    question_id: string;
    choice: string;
  }[];
}

export interface SurveyResult {
  id: string;
  personality_type: string;
  summary: string;
}

export interface PaginatedSurveyResponse {
  items: SurveySummary[];
  total: number;
  page: number;
  page_size: number;
}

