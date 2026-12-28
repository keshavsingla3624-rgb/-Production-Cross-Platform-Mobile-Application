
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonBadge,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonToggle
} from '@ionic/angular/standalone';

import { TaskService } from '../services/task.service';
import { Task } from '../models/task.model';

/* =========================
   TASKS PAGE
========================= */

@Component({
  selector: 'app-tasks',
  standalone: true,
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>My Tasks</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-searchbar
        placeholder="Search tasks..."
        [(ngModel)]="searchText">
      </ion-searchbar>

      <ion-segment [(ngModel)]="filter">
        <ion-segment-button value="All">
          <ion-label>All</ion-label>
        </ion-segment-button>

        <ion-segment-button value="Pending">
          <ion-label>Pending</ion-label>
        </ion-segment-button>

        <ion-segment-button value="Completed">
          <ion-label>Completed</ion-label>
        </ion-segment-button>
      </ion-segment>

      @for (task of filteredTasks; track task.id) {
        <ion-card>
          <ion-card-header>
            <ion-card-title>{{ task.title }}</ion-card-title>
            <ion-badge [color]="task.completed ? 'success' : 'warning'">
              {{ task.completed ? 'Completed' : 'Pending' }}
            </ion-badge>
          </ion-card-header>

          <ion-card-content>
            <p><strong>Subject:</strong> {{ task.subject }}</p>
            <p><strong>Description:</strong> {{ task.description || 'No description' }}</p>
            <p><strong>Priority:</strong> {{ task.priority || 'Medium' }}</p>

            @if (task.dueDate) {
              <p><strong>Due date:</strong> {{ task.dueDate }}</p>
            }

            <ion-button
              size="small"
              color="success"
              (click)="toggleTask(task.id)">
              {{ task.completed ? 'Undo' : 'Complete' }}
            </ion-button>

            <ion-button
              size="small"
              color="danger"
              (click)="deleteTask(task.id)">
              Delete
            </ion-button>
          </ion-card-content>
        </ion-card>
      } @empty {
        <div class="ion-text-center ion-padding">
          <h2>No tasks found</h2>
          <p>Try adding a task from the Home page.</p>
        </div>
      }

    </ion-content>
  `,
  imports: [
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonButton,
    IonBadge,
    IonSearchbar,
    IonSegment,
    IonSegmentButton
  ]
})
export class TasksPage {

  private taskService = inject(TaskService);

  searchText = '';
  filter: 'All' | 'Pending' | 'Completed' = 'All';

  get tasks(): Task[] {
    return this.taskService.tasks();
  }

  get filteredTasks(): Task[] {
    let result = this.tasks;

    if (this.filter === 'Pending') {
      result = result.filter(task => !task.completed);
    }

    if (this.filter === 'Completed') {
      result = result.filter(task => task.completed);
    }

    if (this.searchText.trim()) {
      const search = this.searchText.toLowerCase();

      result = result.filter(task =>
        task.title.toLowerCase().includes(search) ||
        task.subject.toLowerCase().includes(search)
      );
    }

    return result;
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
    }
  }
}

/* =========================
   CALENDAR PAGE
========================= */

@Component({
  selector: 'app-calendar',
  standalone: true,
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Task Calendar</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <h2>Upcoming Deadlines</h2>

      @for (task of datedTasks; track task.id) {
        <ion-card>
          <ion-card-header>
            <ion-card-title>{{ task.title }}</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <p><strong>Subject:</strong> {{ task.subject }}</p>
            <p><strong>Due date:</strong> {{ task.dueDate }}</p>

            @if (task.completed) {
              <ion-badge color="success">Completed</ion-badge>
            } @else if ((task.dueDate ?? '') < today) {
              <ion-badge color="danger">Overdue</ion-badge>
            } @else {
              <ion-badge color="warning">Upcoming</ion-badge>
            }
          </ion-card-content>
        </ion-card>
      } @empty {
        <div class="ion-text-center ion-padding">
          <h2>No deadlines</h2>
          <p>Add due dates to your tasks to see them here.</p>
        </div>
      }

    </ion-content>
  `,
  imports: [
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonBadge
  ]
})
export class CalendarPage {

  private taskService = inject(TaskService);

  today = new Date().toISOString().split('T')[0];

  get datedTasks(): Task[] {
    return this.taskService.tasks()
      .filter(task => !!task.dueDate)
      .sort((a, b) =>
        (a.dueDate ?? '').localeCompare(b.dueDate ?? '')
      );
  }
}

/* =========================
   PROFILE PAGE
========================= */

@Component({
  selector: 'app-profile',
  standalone: true,
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>My Profile</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-card>
        <ion-card-header>
          <ion-card-title>Student Information</ion-card-title>
        </ion-card-header>

        <ion-card-content>

          <ion-item>
            <ion-input
              label="Full Name"
              labelPlacement="floating"
              [(ngModel)]="name">
            </ion-input>
          </ion-item>

          <ion-item>
            <ion-input
              label="Student ID"
              labelPlacement="floating"
              [(ngModel)]="studentId">
            </ion-input>
          </ion-item>

          <ion-item>
            <ion-input
              label="Course"
              labelPlacement="floating"
              [(ngModel)]="course">
            </ion-input>
          </ion-item>

          <ion-item>
            <ion-input
              label="Year"
              labelPlacement="floating"
              [(ngModel)]="year">
            </ion-input>
          </ion-item>

          <ion-button expand="block" (click)="saveProfile()">
            Save Profile
          </ion-button>

        </ion-card-content>
      </ion-card>

    </ion-content>
  `,
  imports: [
    FormsModule,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonInput,
    IonButton
  ]
})
export class ProfilePage {

  name = 'Student Name';
  studentId = '101';
  course = 'BCA';
  year = '3rd Year';

  constructor() {
    this.loadProfile();
  }

  loadProfile() {
    try {
      const saved = localStorage.getItem('studentProfile');

      if (saved) {
        const profile = JSON.parse(saved);

        this.name = profile.name ?? this.name;
        this.studentId = profile.studentId ?? this.studentId;
        this.course = profile.course ?? this.course;
        this.year = profile.year ?? this.year;
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    }
  }

  saveProfile() {
    const profile = {
      name: this.name,
      studentId: this.studentId,
      course: this.course,
      year: this.year
    };

    localStorage.setItem('studentProfile', JSON.stringify(profile));
    alert('Profile saved successfully!');
  }
}

/* =========================
   SETTINGS PAGE
========================= */

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-title>Settings</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">

      <ion-card>
        <ion-card-header>
          <ion-card-title>App Settings</ion-card-title>
        </ion-card-header>

        <ion-card-content>

          <ion-item>
            <ion-label>Dark Mode</ion-label>

            <ion-toggle
              slot="end"
              [checked]="darkMode"
              (ionChange)="toggleDarkMode($event.detail.checked)">
            </ion-toggle>
          </ion-item>

          <p>
            Enable dark mode for a darker application appearance.
          </p>

        </ion-card-content>
      </ion-card>

    </ion-content>
  `,
  imports: [
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonToggle
]
})

export class SettingsPage {

  darkMode = false;

  constructor() {
    this.darkMode = localStorage.getItem('darkMode') === 'true';
    this.applyTheme();
  }

  toggleDarkMode(enabled: boolean) {
    this.darkMode = enabled;

    localStorage.setItem('darkMode', String(enabled));

    this.applyTheme();
  }

  applyTheme() {
    document.documentElement.classList.toggle(
      'ion-palette-dark',
      this.darkMode
    );
  }
}
