import { Routes } from '@angular/router';
import { AlertList } from './alert-list/alert-list';
import { AlertForm } from './alert-form/alert-form';

export const ALERTS_ROUTES: Routes = [
  { path: '', component: AlertList },
  { path: 'new', component: AlertForm },
];
