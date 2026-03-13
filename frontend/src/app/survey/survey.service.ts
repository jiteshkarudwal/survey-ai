import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaginatedSurveyResponse, SurveyQuestion, SurveySubmission, SurveyResult } from './survey.models';

const API_BASE = 'http://localhost:8000/api';

@Injectable({ providedIn: 'root' })
export class SurveyService {
  constructor(private http: HttpClient) {}

  getQuestions(): Observable<SurveyQuestion[]> {
    return this.http.get<SurveyQuestion[]>(`${API_BASE}/survey/questions`);
  }

  getSurveys(page: number, pageSize: number): Observable<PaginatedSurveyResponse> {
    return this.http.get<PaginatedSurveyResponse>(`${API_BASE}/survey/submissions`, {
      params: {
        page,
        page_size: pageSize
      } as any
    });
  }

  submitSurvey(submission: SurveySubmission): Observable<SurveyResult> {
    return this.http.post<SurveyResult>(`${API_BASE}/survey/submit`, submission);
  }

  getSurveyResult(id: string): Observable<SurveyResult> {
    return this.http.get<SurveyResult>(`${API_BASE}/survey/result/${id}`);
  }
}

