import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserDashboardService } from 'src/app/services/user-dashboard.service';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.css']
})
export class FormsComponent implements OnInit {
  file: any;
  userId:any;

  pagedFiles: any[] = [];
  totalFiles: any;
  pageSize: number = 5;
  currentPage: number = 1;
  constructor(private route: ActivatedRoute, private userService:UserDashboardService) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id');
      console.log(this.userId); 
      this.getForm(this.userId);
     
    });
  }

 getForm(userId:any)
 {
  this.userService.getFile(userId).subscribe(
(data)=>{
  this.file=data;
  console.log(this.file);
  this.totalFiles = this.file.length;
  this.pageChanged({ pageIndex: 0, pageSize: this.pageSize });
  
},
(error)=>{
  console.log(error);
}
  );

 } 
 pageChanged(event:any) {
  const startIndex = event.pageIndex * event.pageSize;
  const endIndex = startIndex + event.pageSize;
  this.pagedFiles = this.file.slice(startIndex, endIndex);
  this.currentPage = event.pageIndex + 1;
}
}
