import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-habit-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './habit-tracker.component.html',
  styleUrl: './habit-tracker.component.css'
})
export class HabitTrackerComponent {
  habits = [
    { name: 'Vježbanje 30min', completed: false },
    { name: 'Čitanje knjige', completed: false },
    { name: 'Meditacija', completed: false },
    { name: 'Bez šećera danas', completed: false }
  ];

  toggleHabit(habit: any) {
    habit.completed = !habit.completed;
    // Ovdje ćemo kasnije dodati čuvanje u Firebase
  }
}