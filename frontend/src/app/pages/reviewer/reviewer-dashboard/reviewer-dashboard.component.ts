import { Component, OnInit } from '@angular/core';
import { SafeResourceUrl, DomSanitizer } from '@angular/platform-browser';
import { Employee } from 'src/app/services/employee';
import { ReviewerService } from 'src/app/services/reviewer.service';


@Component({
  selector: 'app-reviewer-dashboard',
  templateUrl: './reviewer-dashboard.component.html',
  styleUrls: ['./reviewer-dashboard.component.css']
})
export class ReviewerDashboardComponent  implements OnInit{
  employee= new Employee();
  employees: any[]=[];
  stage0Employees: any[] = [];
  stage1Employees: any[] = [];
  stage2Employees: any[] = [];

  containerList: number[] = [];
  vmList: number[] = [];
  constructor( private employeeService: ReviewerService){ }
  ngOnInit(): void{

    this.getEmployees();

  }
  getEmployees(){
    this.employeeService.getEmployeesList().subscribe((response)=>{
      if(response != null){
        this.employees =response;
        this.stage0Employees = this.employees.filter(emp => emp.stage === 0);
        this.stage1Employees = this.employees.filter(emp => emp.stage === 1);
        this.stage2Employees = this.employees.filter(emp => emp.stage === 2);
        console.log("Files   ",this.employees);
      }
    });
   
    
  }

  fetchLists() {
    this.employeeService.fetchLists().subscribe(data => {
      this.containerList = data[0]; // First element contains Container list
      this.vmList = data[1]; // Second element contains VM list
      console.log(this.containerList);
      
    });
  }

  doOperation()
  {
    
  }
}


