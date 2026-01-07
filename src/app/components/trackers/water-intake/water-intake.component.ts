import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-water-intake',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './water-intake.component.html',
  styleUrl: './water-intake.component.css'
})
export class WaterIntakeComponent implements OnInit {
  cupsDrank: number = 0;
  goal: number = 8; 

  ngOnInit() {
    
    const saved = localStorage.getItem('waterIntake');
    if (saved) this.cupsDrank = parseInt(saved);
  }

  addCup() {
    if (this.cupsDrank < 20) { 
      this.cupsDrank++;
      this.save();
    }
  }

  removeCup() {
    if (this.cupsDrank > 0) {
      this.cupsDrank--;
      this.save();
    }
  }

  save() {
    localStorage.setItem('waterIntake', this.cupsDrank.toString());
  }

  get percentage(): number {
    return Math.min((this.cupsDrank / this.goal) * 100, 100);
  }
}