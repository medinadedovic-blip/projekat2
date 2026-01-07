import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-sleep-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './sleep-tracker.component.html',
  styleUrl: './sleep-tracker.component.css'
})
export class SleepTrackerComponent implements OnInit {
  hoursSlept: number = 0;
  sleepHistory: number[] = [];

  ngOnInit() {
    const saved = localStorage.getItem('sleepHistory');
    if (saved) {
      this.sleepHistory = JSON.parse(saved);
    }
  }

  saveSleep() {
    if (this.hoursSlept > 0 && this.hoursSlept <= 24) {
      this.sleepHistory.push(this.hoursSlept);
      localStorage.setItem('sleepHistory', JSON.stringify(this.sleepHistory));
      this.hoursSlept = 0;
      alert('Sati spavanja su sačuvani!');
    }
  }
}