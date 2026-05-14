import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserDashboardService } from 'src/app/services/user-dashboard.service';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Location } from '@angular/common';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent {
  title: string = "";
  abstracta: string = "";
  domain: string = "";
  authors: { name: string, email: string }[] = [{ name: '', email: '' }];
  file: File | undefined;

  domainOptions = ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'BlockChain', 'Big Data', 'Data Science'];

  constructor(private http: HttpClient,
    private userDashboardService: UserDashboardService,
    private snack: MatSnackBar,
    private location:Location
    ) { }

  onChange(event: any): void {
    // Get the selected file
    this.file = event.target.files[0];
  }

  addAuthor() {
    this.authors.push({ name: '', email: '' }); // Add a new empty author
  }

  save() {
    let formData = new FormData();
    if(this.title===""||this.title===null)
    {
      this.snack.open("Title cannot be empty","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
     else  if(this.domain===""||this.domain===null)
    {
      this.snack.open("Select Domain","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
   else  if(this.abstracta===""||this.abstracta===null)
    {
      this.snack.open("Abstract cannot be empty","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
   
    for (let author of this.authors) {
      if (author.name.trim() === "" || author.email.trim() === "") {
        this.snack.open("Author name and email cannot be empty", "", {
          duration: 2000,
          verticalPosition: 'bottom',
          horizontalPosition: 'center'
        });
        return;
      }
    }
    
    
    
    formData.append('file', this.file as Blob);
    formData.append('title', this.title);
    formData.append('domain', this.domain);
    formData.append('abstract', this.abstracta);
    formData.append('authors', JSON.stringify(this.authors));

    this.userDashboardService.addFile(formData).subscribe(
      (data: any) => {
        console.log(data);
        Swal.fire('Success', 'File uploaded successfully', 'success');
       this.location.back();
      },
      (error) => {
        console.log(error);
        Swal.fire('Error !!', 'File already Uploaded Select another file', 'error');
      }
    );
  }
}