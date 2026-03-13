import { createReducer, on } from '@ngrx/store';
import * as SurveyActions from './survey.actions';
import { SurveySummary, SurveyResult } from '../survey/survey.models';

export interface SurveyState {
  surveys: SurveySummary[];
  total: number;
  page: number;
  pageSize: number;
  loading: boolean;
  error?: string | null;
  lastResult?: SurveyResult | null;
}

export const initialState: SurveyState = {
  surveys: [],
  total: 0,
  page: 1,
  pageSize: 10,
  loading: false,
  error: null,
  lastResult: null
};

export const surveyReducer = createReducer(
  initialState,
  on(SurveyActions.loadSurveys, (state, { page, pageSize }) => ({
    ...state,
    loading: true,
    error: null,
    page,
    pageSize
  })),
  on(SurveyActions.loadSurveysSuccess, (state, { surveys, total, page, pageSize }) => ({
    ...state,
    loading: false,
    surveys,
    total,
    page,
    pageSize
  })),
  on(SurveyActions.loadSurveysFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(SurveyActions.submitSurvey, state => ({
    ...state,
    loading: true,
    error: null
  })),
  on(SurveyActions.submitSurveySuccess, (state, { result }) => ({
    ...state,
    loading: false,
    lastResult: result
  })),
  on(SurveyActions.submitSurveyFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);

