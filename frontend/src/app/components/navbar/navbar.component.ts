import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  user :any;

  constructor(private router: Router,private login:LoginService) {}

  ngOnInit(): void {
    this.isLoggedIn = this.login.isLoggedIn();
    this.user = this.login.getUser();
    this.login.loginStatusSubject.asObservable().subscribe((data) => {
      this.isLoggedIn = this.login.isLoggedIn();
      this.user = this.login.getUser();
    });
  }


  mainMenuitems:String[] =['Home','About','Call For Papers','Contact Us'];  
  onDropdownChange(event: any): void {
    const selectedRoute = event.target.value;
    this.router.navigateByUrl(selectedRoute);
  } 

  public logout() {
    this.login.logout();
    this.router.navigate(['/']).then(() => {
      // Reload the page
      window.location.href = window.location.href;
  });
    
 
    // this.login.loginStatusSubject.next(false);
  }
}
