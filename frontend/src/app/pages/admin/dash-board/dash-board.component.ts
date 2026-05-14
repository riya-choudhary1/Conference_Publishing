import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { first } from 'rxjs';
import Chart from 'chart.js/auto'; // Import Chart.js
import { PublisherService } from 'src/app/services/publisher.service';

@Component({
  selector: 'app-dash-board',
  templateUrl: './dash-board.component.html',
  styleUrls: ['./dash-board.component.css']
})
export class DashBoardComponent implements OnInit {
  domainCount: any;
  appCount: any;

  constructor(private publisherService: PublisherService) {
    this.pieChart={} as ElementRef;
    this.pieChartInProgress = {} as ElementRef;
    this.pieChartRejected = {} as ElementRef;
    this.lineChart = {} as ElementRef;
  }

  @ViewChild('pieChart') pieChart: ElementRef;
  @ViewChild('pieChartInProgress') pieChartInProgress: ElementRef;
  @ViewChild('pieChartRejected') pieChartRejected: ElementRef;
  @ViewChild('lineChart') lineChart: ElementRef;

  ngOnInit(): void {
    this.fetchDomainCount();
    this.fetchPaperCounts(); 
  }

  fetchDomainCount(): void {
    this.publisherService.fetchDomainCount().pipe(first()).subscribe((response) => {
      if (response != null) {
        this.domainCount = response;
        this.generatePieChart();
        this.generatePieChartInProgress();
        this.generatePieChartRejected();
      }
    },
    (error:any)=>{
      console.log(error);      
    });
  }

  fetchPaperCounts():void{
    this.publisherService.fetchPaperCounts().pipe(first()).subscribe((response)=>{
      if(response != null){
        this.appCount = response
        this.generateLineChart(response); //
     

        
        console.log(" paper method call ",response)
      }
    })
  }


  // Accepted Applications according to domain 
  generatePieChart(): void {
    const labels = this.domainCount.map((item: any) => item.domain);
    const data = this.domainCount.map((item: any) => item.approved);

    const ctx = this.pieChart.nativeElement.getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: [
            'rgba(255, 99, 132, 0.7)',
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 206, 86, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(153, 102, 255, 0.7)',
            'rgba(255, 159, 64, 0.7)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: 'Accepted Applications by Domain'
          }
        }
      }
    });
  }

  generatePieChartInProgress(): void {
    const labels = this.domainCount.map((item: any) => item.domain);
    const data = this.domainCount.map((item: any) => item.inProgress);

    const ctx = this.pieChartInProgress.nativeElement.getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: [
            'rgba(255, 99, 132, 0.7)',
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 206, 86, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(153, 102, 255, 0.7)',
            'rgba(255, 159, 64, 0.7)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: 'Applications In Progress by Domain'
          }
        }
      }
    });
  }

  generatePieChartRejected(): void {
    const labels = this.domainCount.map((item: any) => item.domain);
    const data = this.domainCount.map((item: any) => item.rejected);

    const ctx = this.pieChartRejected.nativeElement.getContext('2d');
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: labels,
        datasets: [{
          data: data,
          backgroundColor: [
            'rgba(255, 99, 132, 0.7)',
            'rgba(54, 162, 235, 0.7)',
            'rgba(255, 206, 86, 0.7)',
            'rgba(75, 192, 192, 0.7)',
            'rgba(153, 102, 255, 0.7)',
            'rgba(255, 159, 64, 0.7)'
          ],
          borderColor: [
            'rgba(255, 99, 132, 1)',
            'rgba(54, 162, 235, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(255, 159, 64, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: 'Rejected Applications by Domain'
          }
        }
      }
    });
  }

  generateLineChart(response: any): void {
    const labels = ['Total Applications', 'Total Rejected', 'Total In Progress', 'Total Accepted'];
    const data = [response.total , response.rejected , response.inProgress , response.approved ];

    const ctx = this.lineChart.nativeElement.getContext('2d');
    new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Data',
          data: data,
          fill: false,
          borderColor: 'rgba(75, 192, 192, 1)',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
            position: 'top',
          },
          title: {
            display: true,
            text: 'Line Chart for Application Status'
          }
        }
      }
    });
  }
  
}