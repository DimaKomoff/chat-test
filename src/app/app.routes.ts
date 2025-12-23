// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { isLoggedOutGuard } from './core/guards/logged-out.guard';
import { isLoggedInGuard } from './core/guards/logged-in.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'login',
  },
  {
    path: 'login',
    canActivate: [isLoggedOutGuard],
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'signup',
    canActivate: [isLoggedOutGuard],
    loadComponent: () =>
      import('./pages/signup/signup').then(m => m.Signup)
  },
  {
    path: 'chat/:id',
    canActivate: [isLoggedInGuard],
    loadComponent: () =>
        import('./pages/chat/chat').then(m => m.Chat)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
