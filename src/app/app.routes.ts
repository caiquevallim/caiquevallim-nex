import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./features/empty/empty.page').then(m => m.EmptyPage) },
  {
    path: 'tasks',
    loadComponent: () => import('./features/tasks/tasks.page').then(m => m.TasksPage)
  },
  // Non-functional placeholders to show planned sections
  { path: 'users', redirectTo: '' },
  { path: 'settings', redirectTo: '' },
  { path: '**', redirectTo: '' }
];
