import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SurveyListComponent } from './survey/survey-list/survey-list.component';
import { SurveyFormComponent } from './survey/survey-form/survey-form.component';
import { SurveyResultComponent } from './survey/survey-result/survey-result.component';
import { LoginComponent } from './auth/login/login.component';

const routes: Routes = [
  { path: '', redirectTo: 'surveys', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'surveys', component: SurveyListComponent },
  { path: 'surveys/page/:page', component: SurveyListComponent },
  { path: 'survey/new', component: SurveyFormComponent },
  { path: 'survey/result/:id', component: SurveyResultComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

