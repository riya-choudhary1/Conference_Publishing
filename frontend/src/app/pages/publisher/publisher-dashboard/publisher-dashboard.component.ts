import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { first } from 'rxjs';
import { Detail } from 'src/app/services/details';
import { PublisherService } from 'src/app/services/publisher.service';
import Chart from 'chart.js/auto'; // Import Chart.js

@Component({
  selector: 'app-publisher-dashboard',
  templateUrl: './publisher-dashboard.component.html',
  styleUrls: ['./publisher-dashboard.component.css']
})
export class PublisherDashboardComponent implements OnInit {
  domainCount: any;
  domainObj = new Detail();
  domain: any;
  count: any;
  appCount: any;
  appObj = new Detail();
  total: any;
  approved: any;

  

  constructor(private publisherService: PublisherService) {
    this.pieChart = {} as ElementRef;
    this.combinedChart={} as ElementRef;
  }
  @ViewChild('pieChart') pieChart: ElementRef; // Reference to the canvas element
  @ViewChild('combinedChart') combinedChart: ElementRef;

  ngOnInit(): void {
    this.fetchDomainCount();
    this.fetchPaperCounts();
  }

  fetchPaperCounts(): void {
    this.publisherService.fetchPaperCounts().pipe(first()).subscribe((response) => {
      if (Array.isArray(response) && response.length > 0) {
        // Extracting the first object from the array
        const data = response[0]; 

        this.appCount = {
          total: data.total,
          approved: data.approved
        };

        // Call function to generate combined chart
        this.generateCombinedChart();
      }
    });
  }

  fetchDomainCount(): void {
    this.publisherService.fetchDomainCount().pipe(first()).subscribe((response) => {
      if (response != null) {
        this.domainCount = response;
        console.log(" domain method call ", response);

        // Call function to generate pie chart
        this.generatePieChart();
      }
    });
  }

  generatePieChart(): void {
    const labels = this.domainCount.map((item: any) => item.domain);
    const data = this.domainCount.map((item: any) => item.count);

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
            text: 'Domain Distribution'
          }
        }
      }
    });
  }

  generateCombinedChart(): void {
    const labels = ['Received', 'Approved'];
    const data = [this.appCount.total, this.appCount.approved];

    const ctx = this.combinedChart.nativeElement.getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Applications',
          data: data,
          backgroundColor: [
            'rgba(54, 162, 235, 0.7)', // Blue color for received
            'rgba(75, 192, 192, 0.7)'  // Green color for approved
          ],
          borderColor: [
            'rgba(54, 162, 235, 1)',
            'rgba(75, 192, 192, 1)'
          ],
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        },
        plugins: {
          title: {
            display: true,
            text: 'Applications Received vs Approved'
          }
        }
      }
    });
  }
}
