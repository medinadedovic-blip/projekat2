import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import Chart from 'chart.js/auto';

import { jsPDF } from 'jspdf'; 
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-statistic',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './statistic.component.html',
  styleUrl: './statistic.component.css'
})

export class StatisticComponent implements OnInit, AfterViewInit {
  @ViewChild('myChart') chartCanvas!: ElementRef;
  
  @ViewChild('pdfContent') pdfContent!: ElementRef;
  
  waterAmount: number = 0;
  taskCount: number = 0;
  sleepData: any[] = [];

  ngOnInit() {
    this.ucitajPodatke();
  }

  ngAfterViewInit() {
    this.renderChart();
  }

 
  async exportStatistika() {
    if (!this.pdfContent) {
      console.error("Element #pdfContent nije pronađen!");
      return;
    }

    const element = this.pdfContent.nativeElement;
    
    
    const canvas = await html2canvas(element, { 
      scale: 2,
      useCORS: true,
      backgroundColor: document.body.getAttribute('data-theme') === 'dark' ? '#1a1b2e' : '#ffffff'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('Moja-Statistika.pdf');
  }

  ucitajPodatke() {
    const w = localStorage.getItem('waterIntake');
    this.waterAmount = w ? parseInt(w) : 0;

    const t = localStorage.getItem('userTasks');
    this.taskCount = t ? JSON.parse(t).length : 0;

    const s = localStorage.getItem('sleepHistory');
    this.sleepData = s ? JSON.parse(s) : [];
  }

  renderChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    const labels = this.sleepData.slice(-7).map((_, i) => `Dan ${i + 1}`);
    const dataValues = this.sleepData.slice(-7).map(val => (typeof val === 'object' ? val.hours : val));

    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Sati spavanja po danima',
          data: dataValues,
          backgroundColor: 'rgba(42, 111, 201, 0.7)', 
          borderColor: 'rgba(42, 111, 201, 1)',     
          borderWidth: 2 
        }]
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true, max: 24 } }
      }
    });
  }
}