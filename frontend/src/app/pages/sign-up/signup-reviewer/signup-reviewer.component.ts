import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from 'src/app/services/user.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-signup-reviewer',
  templateUrl: './signup-reviewer.component.html',
  styleUrls: ['./signup-reviewer.component.css']
})
export class SignupReviewerComponent  implements OnInit{

  constructor(private userService: UserService, private snack: MatSnackBar){

  }
  ngOnInit(): void {

  }

  public user = {
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    email: '',
    domain:'',
  };

  domainOptions = ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'BlockChain', 'Big Data','Data Science'];


  formSubmit() {
    console.log(this.user);
    if (this.user.username == "" || this.user.username == null) {
      this.snack.open("Username is Reuired","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
    else if (this.user.password == "" || this.user.password == null) {
      this.snack.open("Passward is neccesary","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
    else if (this.user.firstName == "" || this.user.firstName == null) {
      this.snack.open("FirstName Reuired","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
    else if (this.user.lastName == "" || this.user.lastName == null) {
      this.snack.open("LastName is Reuired","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }
   
    else if (this.user.email == "" || this.user.email == null) {
      this.snack.open("E-mail is Reuired","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }  

    else if (this.user.domain == "" || this.user.domain == null) {
      this.snack.open("Domain is Reuired","",
      {
        duration:2000,
        verticalPosition:'bottom',
        horizontalPosition:'center'
      });
      return;
    }  
      



    //validate

    //addUser: userservice
    this.userService.addreviewer(this.user).subscribe(
      (data: any) => {
        //success
        console.log(data);
        //alert('success');
        Swal.fire('Successfully done !! Wait for Admin Approval', 'User id is ' + data.id, 'success');
        window.location.reload();
        
        
      },
      (error) => {
        //error
        console.log(error);
        // alert('something went wrong');
       
        this.snack.open("User alredy register", '', {
          duration: 3000, 
        });
        
      }
    );
  }

  
}



