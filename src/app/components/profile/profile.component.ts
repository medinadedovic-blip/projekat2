import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  user = {
    firstName: '',
    lastName: '',
    isStudent: false
  };

  lastActivities: string[] = [];

  ngOnInit() {
    const savedUser = localStorage.getItem('userData');
    if (savedUser) {
      this.user = JSON.parse(savedUser);
    }
    this.loadActivities();
  }

  loadActivities() {
    this.lastActivities = [];
    if (localStorage.getItem('waterIntake')) this.lastActivities.push('Pio/la si vodu');
    if (localStorage.getItem('userTasks')) this.lastActivities.push('Radio/la si na zadacima');
    if (localStorage.getItem('sleepHistory')) this.lastActivities.push('Pratio/la si spavanje');
    
    if (this.lastActivities.length === 0) {
      this.lastActivities.push('Još nema zabilježenih aktivnosti.');
    }
  }

  saveProfile() {
    localStorage.setItem('userData', JSON.stringify(this.user));
    alert('Profil je uspješno sačuvan!');
  }
}