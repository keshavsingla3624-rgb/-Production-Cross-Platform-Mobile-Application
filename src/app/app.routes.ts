
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () =>
      import('./home/home.page').then(m => m.HomePage)
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./pages/other-pages').then(m => m.TasksPage)
  },
  {
    path: 'calendar',
    loadComponent: () =>
      import('./pages/other-pages').then(m => m.CalendarPage)
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./pages/other-pages').then(m => m.ProfilePage)
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./pages/other-pages').then(m => m.SettingsPage)
  },
  {
    path: '**',
    redirectTo: 'home'
  }
];
