import { Component, OnInit, inject } from '@angular/core';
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
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonList,
  IonBadge,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonCheckbox,
  IonProgressBar
} from '@ionic/angular/standalone';

import { TaskService } from '../services/task.service';
import { Task, TaskPriority } from '../models/task.model';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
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
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonList,
    IonBadge,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonCheckbox,
    IonProgressBar
  ]
})
export class HomePage implements OnInit {
  private taskService = inject(TaskService);

  newTitle = '';
  newSubject = '';
  newDescription = '';
  newDueDate = '';
  newPriority: TaskPriority = 'Medium';

  editingTaskId: number | null = null;

  editTitle = '';
  editSubject = '';
  editDescription = '';
  editDueDate = '';
  editPriority: TaskPriority = 'Medium';

  searchText = '';
  filter: 'All' | 'Pending' | 'Completed' = 'All';

  ngOnInit() {
    this.taskService.loadTasks();
  }

  get tasks() {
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
        task.subject.toLowerCase().includes(search) ||
        (task.description ?? '').toLowerCase().includes(search)
      );
    }

    return result;
  }

  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }

  get overdueTasks(): number {
    const today = new Date().toISOString().split('T')[0];

    return this.tasks.filter(task =>
      !task.completed && !!task.dueDate && task.dueDate < today
    ).length;
  }

  get progressPercentage(): number {
    return this.totalTasks === 0 ? 0 : this.completedTasks / this.totalTasks;
  }

  addTask() {
    if (!this.newTitle.trim() || !this.newSubject.trim()) {
      alert('Please enter task title and subject.');
      return;
    }

    this.taskService.addTask(
      this.newTitle.trim(),
      this.newSubject.trim(),
      this.newDescription.trim(),
      this.newDueDate,
      this.newPriority
    );

    this.newTitle = '';
    this.newSubject = '';
    this.newDescription = '';
    this.newDueDate = '';
    this.newPriority = 'Medium';
  }

  toggleTask(id: number) {
    this.taskService.toggleTask(id);
  }

  deleteTask(id: number) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(id);
    }
  }

  startEdit(task: Task) {
    this.editingTaskId = task.id;
    this.editTitle = task.title;
    this.editSubject = task.subject;
    this.editDescription = task.description ?? '';
    this.editDueDate = task.dueDate ?? '';
    this.editPriority = task.priority ?? 'Medium';
  }

  saveEdit() {
    if (this.editingTaskId === null) return;

    if (!this.editTitle.trim() || !this.editSubject.trim()) {
      alert('Please enter task title and subject.');
      return;
    }

    this.taskService.updateTask(this.editingTaskId, {
      title: this.editTitle.trim(),
      subject: this.editSubject.trim(),
      description: this.editDescription.trim(),
      dueDate: this.editDueDate,
      priority: this.editPriority
    });

    this.cancelEdit();
  }

  cancelEdit() {
    this.editingTaskId = null;
    this.editTitle = '';
    this.editSubject = '';
    this.editDescription = '';
    this.editDueDate = '';
    this.editPriority = 'Medium';
  }
}