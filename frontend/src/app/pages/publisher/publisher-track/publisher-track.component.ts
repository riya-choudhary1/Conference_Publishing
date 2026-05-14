import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { first } from 'rxjs';
import { Detail } from 'src/app/services/details';
import { PublisherService } from 'src/app/services/publisher.service';
import { TransferDataService } from 'src/app/services/transfer-data.service';

@Component({
  selector: 'app-publisher-track',
  templateUrl: './publisher-track.component.html',
  styleUrls: ['./publisher-track.component.css']
})
export class PublisherTrackComponent  implements OnInit{
  id: any;
  userData: any;
  selectedStage: any;
  result=new Detail();
  dated: any;

  //  selectedDecision: any;

  details :any = new Detail();
  constructor(
    private publisherService: PublisherService,
    private router: Router,
    private transferDataService: TransferDataService
  ) {}
  ngOnInit(): void {
    this.id= this.transferDataService.getData();
    this.getHistory(this.id);
    
  }

  //  detailObj = new Detail();
  getHistory(id: any) {
    this.publisherService
      .getDetailList(id)
      .pipe(first())
      .subscribe((response) => {
        if (response != null) {
          this.details = response;
          this.dated=this.details.submissionDate;
          this.getHistoryReviewer(id);
          console.log(' response  ', response);
        } else {
        }
      });
  }
getFormateDate():string{
return this.dated.toISOString().split('T')[0];
}

  getHistoryReviewer(id: any) {
    this.publisherService
      .getReviewerData(id)
      .pipe(first())
      .subscribe((response) => {
        if (response != null) {
          this.userData = response;
          console.log(' response  ', response);
        } else {
        }
      });
  }

  updateStatus(pId: any, value: any){
    console.log(" updateStatus    ",pId,"   ",value)
    let details = new Detail();
    details.formId = pId;
    details.stage = value;

    this.publisherService.updatestageByPaperID(details)
    .pipe(first())
    .subscribe((response)=> {
      if (response != null) {
        console.log(' response for finalverdict ', pId,' ',value  );
      } else {
      }
    }); 
  }
}
