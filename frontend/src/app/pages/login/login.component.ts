import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData = {
    username: '',
    password: '',
  };

  constructor(
    private snack: MatSnackBar,
    private login: LoginService,
    private router: Router
  ) {}

  ngOnInit(): void {}

  formSubmit() {
    console.log('login btn clicked');

    if (
      this.loginData.username.trim() == '' ||
      this.loginData.username == null
    ) {
      this.snack.open('Username is required !! ', '', {
        duration: 3000,
      });
      return;
    }

    if (
      this.loginData.password.trim() == '' ||
      this.loginData.password == null
    ) {
      this.snack.open('Password is required !! ', '', {
        duration: 3000,
      });
      return;
    }

    //request to server to generate token
    this.login.generateToken(this.loginData).subscribe(
      (data: any) => {
        console.log('success');
        console.log(data);

        //login...
        this.login.loginUser(data.token);

        this.login.getCurrentUser().subscribe((user: any) => {
          this.login.setUser(user);
          console.log(user);
          //redirect ...ADMIN: admin-dashboard
          //redirect ...USER:normal-dashboard
          if (this.login.getUserRole() == 'ADMIN') {
            //admin dashboard
            console.log("admin")
            // window.location.href = '/admin';  
            this.router.navigate(['admin']);
            this.login.loginStatusSubject.next(true);
          }
          else if (this.login.getUserRole() == 'REVIEWER')

          {
            console.log("inside reviwer role")
        
            // window.location.href = '/reviewer-dashboard';

            const approved=this.login.getUserApprovalStatus();
            console.log("Approved Status:- ",approved)

            if (approved !== null) {
              if (approved) {
                // User is approved
                // Perform actions accordingly

                // Navigate to Reviewer- Dashboard
            this.router.navigate(['reviewer-dashboard']);
            this.login.loginStatusSubject.next(true);

              } else {
                // User is not approved
                // Handle not approved scenario
                this.snack.open("Reviewer Not Approved Till Now !! ",'',{
                  duration:3000,
                });

              }
            } 

            
           

          }
          
          else if (this.login.getUserRole() == 'USER') {
            //normal user dashbaord
            // window.location.href = '/user-dashboard';

            console.log("inside user role")

            this.router.navigate(['user-dashboard']);
            this.login.loginStatusSubject.next(true);
          } 
          else if(this.login.getUserRole()=='PUBLISHER')
          {
            console.log("Inside Publisher")
            this.router.navigate(['publisher-dashboard']);
            this.login.loginStatusSubject.next(true);

          }
          else {
            this.login.logout();
          }
        });
      },
      (error) => {
        console.log('Error !');
        console.log(error);
        this.snack.open('Invalid Details !! Try again', '', {
          duration: 3000,
        });
      }
    );
  }
}
