import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Task {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-task-planner',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-planner.component.html',
  styleUrl: './task-planner.component.css'
})
export class TaskPlannerComponent implements OnInit {
  newTaskText: string = '';
  tasks: Task[] = [];

  ngOnInit() {
    const saved = localStorage.getItem('userTasks');
    if (saved) {
      this.tasks = JSON.parse(saved);
    }
  }

  addTask() {
    if (this.newTaskText.trim()) {
      this.tasks.push({ text: this.newTaskText, completed: false });
      this.newTaskText = '';
      this.save();
    }
  }

  toggleTask(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.save();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.save();
  }

  save() {
    localStorage.setItem('userTasks', JSON.stringify(this.tasks));
  }
}