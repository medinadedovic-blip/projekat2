import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-meal-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './meal-planner.component.html',
  styleUrl: './meal-planner.component.css'
})
export class MealPlannerComponent implements OnInit {
  
  meals: any = {
    dorucak: '',
    rucak: '',
    vecera: ''
  };

  ngOnInit() {
    const savedMeals = localStorage.getItem('userMeals');
    if (savedMeals) {
      this.meals = JSON.parse(savedMeals);
    }
  }

  saveMeals() {
    localStorage.setItem('userMeals', JSON.stringify(this.meals));
    alert('Plan obroka je sačuvan!');
  }

  clearPlan() {
    this.meals = { dorucak: '', rucak: '', vecera: '' };
    localStorage.removeItem('userMeals');
  }
}