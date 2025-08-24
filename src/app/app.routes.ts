import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home'),
  },
  {
    path: 'all-post',
    loadComponent: () => import('./pages/all-posts/all-posts'),
  },
  {
    path: '**',
    pathMatch: 'full',
    redirectTo: '',
  },
];
