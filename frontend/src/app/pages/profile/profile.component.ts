import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user :any;
  constructor(private login: LoginService,private  location :Location){}
  ngOnInit(): void {
    this.user = this.login.getUser();
  }
  public back(){
this.location.back();
  }
}
