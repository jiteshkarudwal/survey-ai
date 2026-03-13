import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { AppState } from '../../state';
import * as SurveyActions from '../../state/survey.actions';
import { SurveyQuestion } from '../survey.models';
import { SurveyService } from '../survey.service';

@Component({
  selector: 'app-survey-form',
  templateUrl: './survey-form.component.html',
  styleUrls: ['./survey-form.component.css']
})
export class SurveyFormComponent implements OnInit {
  form!: FormGroup;
  questions: SurveyQuestion[] = [];
  currentIndex = 0;

  constructor(
    private fb: FormBuilder,
    private surveyService: SurveyService,
    private store: Store<AppState>,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      respondent_name: ['', Validators.required],
      age: [null],
      answers: this.fb.array([])
    });

    this.surveyService.getQuestions().subscribe(questions => {
      this.questions = questions;
      const answersArray = this.answersArray;
      questions.forEach(q => {
        answersArray.push(
          this.fb.group({
            question_id: [q.id],
            choice: ['', Validators.required]
          })
        );
      });
    });
  }

  get answersArray(): FormArray {
    return this.form.get('answers') as FormArray;
  }

  get currentQuestion(): SurveyQuestion | null {
    return this.questions[this.currentIndex] || null;
  }

  next(): void {
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
    }
  }

  prev(): void {
    if (this.currentIndex > 0) {
      this.currentIndex--;
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.store.dispatch(
      SurveyActions.submitSurvey({
        submission: this.form.value
      })
    );

    this.router.navigate(['/surveys']);
  }
}

