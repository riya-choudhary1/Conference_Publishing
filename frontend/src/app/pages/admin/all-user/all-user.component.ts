import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-all-user',
  templateUrl: './all-user.component.html',
  styleUrls: ['./all-user.component.css']
})
export class AllUserComponent implements OnInit {

user:any[]=[];
pagedUsers: any[] = [];
totalUsers: any;
pageSize: number = 5;
currentPage: number = 1;

constructor(private userService:UserService){

}
ngOnInit(): void {
 this.loadUser();
}

loadUser(){
  this.userService.getUser().subscribe(
    (data:any[])=>{
      this.user=data;
      this.totalUsers = this.user.length;
        this.pageChanged({ pageIndex: 0, pageSize: this.pageSize });
    },
    (error)=>{
      console.log(error);
      console.log("Error fetching in User Details");
      
      
    }
  );
}
pageChanged(event:any) {
  const startIndex = event.pageIndex * event.pageSize;
  const endIndex = startIndex + event.pageSize;
  this.pagedUsers = this.user.slice(startIndex, endIndex);
  this.currentPage = event.pageIndex + 1;
}
}
