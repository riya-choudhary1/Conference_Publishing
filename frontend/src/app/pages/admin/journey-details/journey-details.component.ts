import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdminService } from 'src/app/services/admin.service';

@Component({
  selector: 'app-journey-details',
  templateUrl: './journey-details.component.html',
  styleUrls: ['./journey-details.component.css']
})
export class JourneyDetailsComponent  implements OnInit{

formId:any;
formData:any
reviewerAction:any;


constructor(private route:ActivatedRoute,private adminService:AdminService){}

  ngOnInit(): void {
    this.route.paramMap.subscribe(
      params=>{
          this.formId=params.get('formId')
          console.log("Form id for journey - details",this.formId);
          this.getFormBYFormId(this.formId);
        }  );

      // CAll function to see paper status.

  }


  getFormBYFormId(formId:any)
  {

this.adminService.getFileByFormId(formId).subscribe(
  (data:any)=>{
    this.formData=data;
    console.log("Form data for admin dashbord",this.formData);    
    this.reviewerAction=this.formData[0].reviewer.reviewerActions;
    console.log(this.reviewerAction);
    
    
  },
  (error)=>{
    console.log(error);
  }
);

  }

}
