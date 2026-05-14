import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { first } from 'rxjs';
import { Detail } from 'src/app/services/details';
import { PublisherService } from 'src/app/services/publisher.service';
import { TransferDataService } from 'src/app/services/transfer-data.service';

@Component({
  selector: 'app-publisher-list',
  templateUrl: './publisher-list.component.html',
  styleUrls: ['./publisher-list.component.css']
})
export class PublisherListComponent {
  lists:any;
  id:any;
  userData :any;
  detailObj = new Detail();

  
  constructor(private publisherService: PublisherService,private router:Router , private transferDataService: TransferDataService) {}

  ngOnInit(): void {
    this.findPapersByStageThree();
  }

  findPapersByStageThree() {
    this.publisherService
      .findPapersByStageThree()
      .pipe(first())
      .subscribe((response) => {
        if (response != null) {
          this.lists = response;
          console.log('list method call ', response);
        }
      });
  }
 
    // this.id=id;

    
    
  
  // setData() {
    // this.transferDataService.setData(this.id);
  //   console.log("data set for another component")
  // }
  // setData(id);



  fun(id:string){
    console.log("collecting data")
    console.log(id)
    this.transferDataService.setData(id);
    this.router.navigate(['/publisher-track']); 
     // console.log("id   ",this.detailObj);
   }

}