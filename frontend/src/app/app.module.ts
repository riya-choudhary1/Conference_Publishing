import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import {MatButtonModule} from '@angular/material/button';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/sign-up/signup/signup.component';
import { HomeComponent } from './pages/home/home.component';

import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';
import {MatTableModule} from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {MatPaginatorModule} from '@angular/material/paginator';
import { HttpClientModule } from '@angular/common/http';
import { authInterceptorProviders } from './services/auth.interceptor';
import { DashBoardComponent } from './pages/admin/dash-board/dash-board.component';
import { ReviewerDashboardComponent } from './pages/reviewer/reviewer-dashboard/reviewer-dashboard.component';
import { UserDashboardComponent } from './pages/user/user-dashboard/user-dashboard.component';
import { PostsComponent } from './pages/home/posts/posts.component';
import { RulesComponent } from './pages/home/rules/rules.component';
import { ContainerComponent } from './pages/home/container/container.component';
import { SearchComponent } from './pages/home/container/search/search.component';

import { PublisherDashboardComponent } from './pages/publisher/publisher-dashboard/publisher-dashboard.component';
import { SignupReviewerComponent } from './pages/sign-up/signup-reviewer/signup-reviewer.component';

import { ProfileComponent } from './pages/profile/profile.component';
import { DomainStatusComponent } from './pages/admin/domain-status/domain-status.component';
import { JourneyDetailsComponent } from './pages/admin/journey-details/journey-details.component';
import { PublisherTrackComponent } from './pages/publisher/publisher-track/publisher-track.component';
import { NgxUiLoaderModule, NgxUiLoaderHttpModule } from 'ngx-ui-loader';
import { AllReviewerComponent } from './pages/admin/all-reviewer/all-reviewer.component';
import { CheakPaperComponent } from './pages/reviewer/cheak-paper/cheak-paper.component';
import { UserSubmissionsComponent } from './pages/user/user-submissions/user-submissions.component';
import { PublisherListComponent } from './pages/publisher/publisher-list/publisher-list.component';
import { MatRadioModule } from '@angular/material/radio';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { DefaultArcObject } from 'd3-shape';
import { ScaleLinear, ScalePoint, ScaleTime } from 'd3-scale';
import { BaseType } from 'd3-selection';
import {  ScaleBand } from 'd3-scale';
import { CurveFactory } from 'd3-shape';
import { AllUserComponent } from './pages/admin/all-user/all-user.component';
import { FormsComponent } from './pages/admin/forms/forms.component';


@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    LoginComponent,
    SignupComponent,
    HomeComponent,
    DashBoardComponent,
    ReviewerDashboardComponent,
    UserDashboardComponent,
     PublisherDashboardComponent
    ,PostsComponent,RulesComponent,SearchComponent,
    ContainerComponent, SignupReviewerComponent, ProfileComponent, DomainStatusComponent, JourneyDetailsComponent, PublisherTrackComponent, AllReviewerComponent,CheakPaperComponent, UserSubmissionsComponent, PublisherListComponent, AllUserComponent, FormsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatInputModule,MatFormFieldModule,
    FormsModule,MatSnackBarModule,
    MatCardModule,MatToolbarModule,
    MatIconModule,
    MatListModule,MatSlideToggleModule,MatSelectModule,
    MatTableModule,MatProgressSpinnerModule,MatPaginatorModule,HttpClientModule,
    NgxUiLoaderModule,
    NgxUiLoaderHttpModule.forRoot({
      showForeground: true,
    }),
  MatRadioModule
,NgxChartsModule,  ],
  providers: [ authInterceptorProviders],
  bootstrap: [AppComponent]
})
export class AppModule { }
