import { Routes } from '@angular/router';
import { EventList } from './event-list/event-list';
import { EventForm } from './event-form/event-form';
import { EventDetail } from './event-detail/event-detail';

export const EVENTS_ROUTES: Routes = [
  { path: '', component: EventList },
  { path: 'new', component: EventForm },
  { path: ':id', component: EventDetail },
];
