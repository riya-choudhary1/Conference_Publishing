import { Component } from '@angular/core';
import { UserSubm } from 'src/app/services/user-subm';
import { UserSubmissionsService } from 'src/app/services/user-submissions.service';

@Component({
  selector: 'app-user-submissions',
  templateUrl: './user-submissions.component.html',
  styleUrls: ['./user-submissions.component.css']
})
export class UserSubmissionsComponent {
  usersubm = new UserSubm();
  usersubms:any[]=[];
  constructor(private userService: UserSubmissionsService){ }
  ngOnInit(): void{
    this.getFileData();
  }

  getFileData()
  {
    this.userService.getFileDetails().subscribe((response)=>{
      if(response != null){
        this.usersubms =response;
        console.log("Data   ",this.usersubms);
      }
    });
  }
}