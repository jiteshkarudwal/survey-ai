import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import * as SurveyActions from './survey.actions';
import { SurveyService } from '../survey/survey.service';

@Injectable()
export class SurveyEffects {
  loadSurveys$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SurveyActions.loadSurveys),
      mergeMap(action =>
        this.surveyService.getSurveys(action.page, action.pageSize).pipe(
          map(response =>
            SurveyActions.loadSurveysSuccess({
              surveys: response.items,
              total: response.total,
              page: response.page,
              pageSize: response.page_size
            })
          ),
          catchError(error =>
            of(SurveyActions.loadSurveysFailure({ error: error.message || 'Failed to load surveys' }))
          )
        )
      )
    )
  );

  submitSurvey$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SurveyActions.submitSurvey),
      mergeMap(action =>
        this.surveyService.submitSurvey(action.submission).pipe(
          map(result => SurveyActions.submitSurveySuccess({ result })),
          catchError(error =>
            of(SurveyActions.submitSurveyFailure({ error: error.message || 'Failed to submit survey' }))
          )
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private surveyService: SurveyService
  ) {}
}

