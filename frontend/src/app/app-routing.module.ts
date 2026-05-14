import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/sign-up/signup/signup.component';
import { DashBoardComponent } from './pages/admin/dash-board/dash-board.component';
import { UserDashboardComponent } from './pages/user/user-dashboard/user-dashboard.component';
import { ReviewerDashboardComponent } from './pages/reviewer/reviewer-dashboard/reviewer-dashboard.component';
import { AdminGuard } from './services/admin.guard';
import { UserGuard } from './services/user.guard';
import { ReviewGuard } from './services/reviewer.guard';
import { PublisherDashboardComponent } from './pages/publisher/publisher-dashboard/publisher-dashboard.component';
import { SignupReviewerComponent } from './pages/sign-up/signup-reviewer/signup-reviewer.component';

import { ProfileComponent } from './pages/profile/profile.component';
import { DomainStatusComponent } from './pages/admin/domain-status/domain-status.component';
import { JourneyDetailsComponent } from './pages/admin/journey-details/journey-details.component';
import { PublisherTrackComponent } from './pages/publisher/publisher-track/publisher-track.component';
import { AllReviewerComponent } from './pages/admin/all-reviewer/all-reviewer.component';
import { CheakPaperComponent } from './pages/reviewer/cheak-paper/cheak-paper.component';
import { UserSubmissionsComponent } from './pages/user/user-submissions/user-submissions.component';
import { PublisherListComponent } from './pages/publisher/publisher-list/publisher-list.component';
import { AllUserComponent } from './pages/admin/all-user/all-user.component';
import { FormsComponent } from './pages/admin/forms/forms.component';

const routes: Routes = [
  //Home Page
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full',
  },
  //Sign-up Page
  {
    path: 'signup',
    component: SignupComponent,
    pathMatch: 'full',

  },

  {
    path: 'signup-reviewer',
    component: SignupReviewerComponent,
    pathMatch: 'full'
  },
  //Login  Page
  {
    path: 'login',
    component: LoginComponent,
    pathMatch: 'full',
  },
  {
    path: 'profile',
    component: ProfileComponent
  },
  //Admin  Panel
  {
    path: 'admin',
    component: DashBoardComponent,
    canActivate: [AdminGuard],
    children: [
    ]

  },
  {
    path: 'domain-status/:domain',
    component: DomainStatusComponent
  },
  {
    path: 'journey-det/:formId',
    component: JourneyDetailsComponent
  },
  {
    path:'all-reviewer',
    component:AllReviewerComponent
  },
  {
    path:'all-user',
    component:AllUserComponent
  },
  {
    path:'forms/:id',
    component:FormsComponent
  },
  //User  Panel
  {
    path: 'user-dashboard',
    component: UserSubmissionsComponent,
    canActivate:[UserGuard],
    children: []
  },

  {
path:'create-submission',
component:UserDashboardComponent
  },
  //Reviewer  Panel
  {
    path: 'reviewer-dashboard',
    component: ReviewerDashboardComponent,
    canActivate: [ReviewGuard],
    children: []
  },

  {path:'cheak-paper/:formId',
  component:CheakPaperComponent
},
  //Publisher Panel
  {
    path: 'publisher-dashboard',
    component: PublisherDashboardComponent
  },
  {
    path:'publisher-list',
    component:PublisherListComponent
  },
  {
    path: 'publisher-track',
    component:PublisherTrackComponent
  }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
