import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AppState } from '../../state';
import * as SurveyActions from '../../state/survey.actions';
import { SurveySummary } from '../survey.models';

@Component({
  selector: 'app-survey-list',
  templateUrl: './survey-list.component.html',
  styleUrls: ['./survey-list.component.css']
})
export class SurveyListComponent implements OnInit {
  surveys$: Observable<SurveySummary[]>;
  total$: Observable<number>;
  page$: Observable<number>;
  pageSize$: Observable<number>;

  constructor(
    private store: Store<AppState>,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.surveys$ = this.store.select(state => state.survey.surveys);
    this.total$ = this.store.select(state => state.survey.total);
    this.page$ = this.store.select(state => state.survey.page);
    this.pageSize$ = this.store.select(state => state.survey.pageSize);
  }

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        map(params => Number(params.get('page') || '1'))
      )
      .subscribe(page => {
        this.loadPage(page);
      });
  }

  loadPage(page: number): void {
    const pageSize = 10;
    this.store.dispatch(SurveyActions.loadSurveys({ page, pageSize }));
    this.router.navigate(['/surveys', 'page', page], { replaceUrl: true });
  }

  onNext(currentPage: number): void {
    this.loadPage(currentPage + 1);
  }

  onPrev(currentPage: number): void {
    if (currentPage > 1) {
      this.loadPage(currentPage - 1);
    }
  }
}

