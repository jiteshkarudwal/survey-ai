import { ActionReducerMap } from '@ngrx/store';
import { surveyReducer, SurveyState } from './survey.reducer';

export interface AppState {
  survey: SurveyState;
}

export const reducers: ActionReducerMap<AppState> = {
  survey: surveyReducer
};

