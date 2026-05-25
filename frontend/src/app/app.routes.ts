import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/it02-1-home/it02-1-home.component').then(m => m.It021HomeComponent)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/it02-2-register/it02-2-register.component').then(m => m.It022RegisterComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/it02-3-dashboard/it02-3-dashboard.component').then(m => m.It023DashboardComponent),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '' }
];
