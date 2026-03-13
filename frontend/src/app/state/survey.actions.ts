import { createAction, props } from '@ngrx/store';
import { SurveySummary, SurveySubmission, SurveyResult } from '../survey/survey.models';

export const loadSurveys = createAction(
  '[Survey List] Load Surveys',
  props<{ page: number; pageSize: number }>()
);

export const loadSurveysSuccess = createAction(
  '[Survey API] Load Surveys Success',
  props<{ surveys: SurveySummary[]; total: number; page: number; pageSize: number }>()
);

export const loadSurveysFailure = createAction(
  '[Survey API] Load Surveys Failure',
  props<{ error: string }>()
);

export const submitSurvey = createAction(
  '[Survey Form] Submit Survey',
  props<{ submission: SurveySubmission }>()
);

export const submitSurveySuccess = createAction(
  '[Survey API] Submit Survey Success',
  props<{ result: SurveyResult }>()
);

export const submitSurveyFailure = createAction(
  '[Survey API] Submit Survey Failure',
  props<{ error: string }>()
);

