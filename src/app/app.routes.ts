import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'tasks' },
  {
    path: 'tasks',
    loadComponent: () => import('./features/tasks/tasks.page').then(m => m.TasksPage)
  },
  // Non-functional placeholders to show planned sections
  { path: 'users', redirectTo: 'tasks' },
  { path: 'settings', redirectTo: 'tasks' },
  { path: '**', redirectTo: 'tasks' }
];
