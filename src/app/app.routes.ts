import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent }, 
  { path: 'achievements', loadComponent: () => import('./shared/components/placeholder.component').then(m => m.PlaceholderComponent) },
  { path: 'transformations', loadComponent: () => import('./shared/components/placeholder.component').then(m => m.PlaceholderComponent) },
  { path: 'gallery', loadComponent: () => import('./shared/components/placeholder.component').then(m => m.PlaceholderComponent) },
  { path: 'about', loadComponent: () => import('./shared/components/placeholder.component').then(m => m.PlaceholderComponent) },
  { path: 'booking', loadComponent: () => import('./shared/components/placeholder.component').then(m => m.PlaceholderComponent) },
  { path: 'contact', loadComponent: () => import('./shared/components/placeholder.component').then(m => m.PlaceholderComponent) },

  { path: '**', redirectTo: '' }
];
