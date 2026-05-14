import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { SafeResourceUrl, DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { first } from 'rxjs';
import { ReviewerService } from 'src/app/services/reviewer.service';

@Component({
  selector: 'app-cheak-paper',
  templateUrl: './cheak-paper.component.html',
  styleUrls: ['./cheak-paper.component.css']
})
export class CheakPaperComponent implements OnInit {
formId:any;
pdfSrc!: SafeResourceUrl;
fileContent:any;
recommendation: any;
paperCheck:any={marks:null,feedBack:'',stage:null};

constructor(private fileService:ReviewerService,private sanitizer: DomSanitizer,private route: ActivatedRoute,
  private location:Location) { }

ngOnInit(): void {
  this.route.params.subscribe(params => {
    this.formId = params['formId'];
    console.log("FormId",this.formId);
    this.getFileByFormId(this.formId);
  });
  this.recommendation = '';
  
}
//Get file and file details 
getFileByFormId(formId:any)
{
console.log("Inside file function",formId)
this.fileService.getFilesById(formId).subscribe(
  
  (data: any[]) => {
    console.log('File data:', data);
    if(data.length>0){
      this.fileContent=data[0];
      const fileName=data[0].fileName;
      console.log('File name:', fileName);
      this.getFile(fileName);
    }
    else {
      console.error('No file data found.');
    }
 },
  (error) => {
    console.error('Error fetching file data:', error);
  }
);
}
getFile(fileName:any) {
  // Change to the actual PDF file name
  this.fileService.getFile(fileName).subscribe((data: Blob) => {
    const unsafeUrl = URL.createObjectURL(data);
    this.pdfSrc = this.sanitizer.bypassSecurityTrustResourceUrl(unsafeUrl);
  });
}
// Submit FeedBack Form 
submitForm() {
    if (!this.recommendation) {
      console.error('Please select a recommendation.');
      return;
    }
    if (this.recommendation === 'recommend') {
      this.paperCheck.stage = this.fileContent.stage + 1; // Approve and increase stage by 1
    } else if (this.recommendation === 'notRecommend') {
      this.paperCheck.stage = 6; // Not Recommend and set stage to 6
    } 
    this.fileService.updatePaper(this.formId, this.paperCheck).subscribe(
      (response: any) => {
        console.log('Reviewer updated successfully', response);
        console.log("this is form feedback",this.paperCheck);
        
        this.location.back();
      },
      (error: any) => {
        console.log(error);
      }
    );
  }
// Write Another Required method 
  

}