import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { Dashboard } from './dashboard/dashboard';

export const routes: Routes = [
  { path: 'header', component: Header },
  { path: '', redirectTo: 'header', pathMatch: 'full' },

  { path: 'sidebar', component: Sidebar },
  { path: '', redirectTo: 'sidebar', pathMatch: 'full' },

  { path: 'dashboard', component: Dashboard },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
