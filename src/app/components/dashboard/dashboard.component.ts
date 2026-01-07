import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabitTrackerComponent } from '../trackers/habit-tracker/habit-tracker.component';
import { WaterIntakeComponent } from '../trackers/water-intake/water-intake.component'; 
import { SleepTrackerComponent } from '../trackers/sleep-tracker/sleep-tracker.component';
import { MealPlannerComponent } from '../trackers/meal-planner/meal-planner.component';
import { TaskPlannerComponent } from '../trackers/task-planner/task-planner.component';
import { StudentFunComponent } from '../student-fun/student-fun.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, 
    HabitTrackerComponent, 
    WaterIntakeComponent, 
    SleepTrackerComponent,
    MealPlannerComponent,
    TaskPlannerComponent,
    StudentFunComponent
  ], 
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  
  
  isDarkMode = false;

  allTrackers = [
    { id: 1, name: 'Habit Tracker', active: false },
    { id: 2, name: 'Sleep Tracker', active: false },
    { id: 3, name: 'Water Intake', active: false },
    { id: 4, name: 'Meal Planner', active: false },
    { id: 5, name: 'Task Planner', active: false },
    { id: 6, name: 'Student Fun Zone', active: false }
  ];

  toggleTracker(tracker: any) {
    tracker.active = !tracker.active;
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    const theme = this.isDarkMode ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', theme);
  }
}