import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AdminService } from 'src/app/services/admin.service';

@Component({
  selector: 'app-domain-status',
  templateUrl: './domain-status.component.html',
  styleUrls: ['./domain-status.component.css']
})
export class DomainStatusComponent implements OnInit {
  domain:any ;
  data: any[] = [];
  currentPage: number = 0;
  pageSize: number = 10;
  totalItems: number = 0;

  constructor(private route: ActivatedRoute, private adminService: AdminService) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.domain = params.get('domain');
      console.log(this.domain);
      
      this.loadData();
    });
  }

  loadData(): void {
    this.adminService.getPaginatedFilesByDomain( this.currentPage, this.pageSize,this.domain)
      .subscribe(
        (response: any) => {
          this.data = response.content;
       
          this.totalItems = response.totalElements;
          console.log(this.data);
        },
        (error: any) => {
          console.error('Error fetching data:', error);
        }
      );
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadData();
  }
}