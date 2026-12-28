
import { Injectable, signal } from '@angular/core';
import { Task, TaskPriority } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  tasks = signal<Task[]>([]);

  loadTasks() {
    try {
      const data = localStorage.getItem('tasks');

      if (data) {
        const savedTasks: Task[] = JSON.parse(data);

        if (Array.isArray(savedTasks)) {
          this.tasks.set(
            savedTasks.map(task => ({
              ...task,
              description: task.description ?? '',
              dueDate: task.dueDate ?? '',
              priority: task.priority ?? 'Medium'
            }))
          );
        }
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
      this.tasks.set([]);
    }
  }

  saveTasks() {
    try {
      localStorage.setItem(
        'tasks',
        JSON.stringify(this.tasks())
      );
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  }

  addTask(
    title: string,
    subject: string,
    description: string,
    dueDate: string,
    priority: TaskPriority
  ) {
    const newTask: Task = {
      id: Date.now(),
      title,
      subject,
      description,
      dueDate,
      priority,
      completed: false,
      updatedAt: Date.now()
    };

    this.tasks.update(oldTasks => [...oldTasks, newTask]);

    this.saveTasks();
  }

  deleteTask(id: number) {
    this.tasks.update(oldTasks =>
      oldTasks.filter(task => task.id !== id)
    );

    this.saveTasks();
  }

  toggleTask(id: number) {
    this.tasks.update(oldTasks =>
      oldTasks.map(task =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
              updatedAt: Date.now()
            }
          : task
      )
    );

    this.saveTasks();
  }

  updateTask(id: number, changes: Partial<Task>) {
    this.tasks.update(oldTasks =>
      oldTasks.map(task =>
        task.id === id
          ? {
              ...task,
              ...changes,
              id: task.id,
              updatedAt: Date.now()
            }
          : task
      )
    );

    this.saveTasks();
  }
}
