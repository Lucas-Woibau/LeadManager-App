import { Routes } from '@angular/router';
import { LeadsComponent } from './leads/leads/leads';

export const routes: Routes = [
  {
    path: '',
    component: LeadsComponent,
  },
  { path: '', redirectTo: 'leads', pathMatch: 'full' },
  { path: '**', redirectTo: 'leads' },
];
