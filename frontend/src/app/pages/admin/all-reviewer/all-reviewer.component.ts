import { Component, OnInit } from '@angular/core';
import { ReviewerService } from 'src/app/services/reviewer.service';

@Component({
  selector: 'app-all-reviewer',
  templateUrl: './all-reviewer.component.html',
  styleUrls: ['./all-reviewer.component.css']
})
export class AllReviewerComponent implements OnInit {
 

  reviewers: any[] = [];
  pagedReviewer: any[] = [];
totalReviewer: any;
pageSize: number = 5;
currentPage: number = 1;

  constructor(private reviewerService: ReviewerService){}

  ngOnInit(): void {
    this.loadReviewers();
  }
  approveUser(id:any)
  {
    this.reviewerService.approveReviewer(id).subscribe(
      (response) => {
        console.log(response); // Handle successful approval
        // Reload the reviewers list after approval
        this.loadReviewers();
        window.location.reload()
        
      },
      (error) => {
        console.error(error); // Handle error
      }


    );

  }


  loadReviewers(){
    this.reviewerService.getAllReviewers().subscribe(

      (data: any[]) => {
        this.reviewers = data;
        this.totalReviewer = this.reviewers.length;
        this.pageChanged({ pageIndex: 0, pageSize: this.pageSize });
      },
      error => {
        console.log('Error fetching reviewers:', error);
      }
    );
  }
  pageChanged(event:any) {
    const startIndex = event.pageIndex * event.pageSize;
    const endIndex = startIndex + event.pageSize;
    this.pagedReviewer = this.reviewers.slice(startIndex, endIndex);
    this.currentPage = event.pageIndex + 1;
  }
}
