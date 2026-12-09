import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Event } from '../../../models/event.model';
import { EventDatePipe } from '../../pipes/event-date';

@Component({
  selector: 'app-event-card',
  imports: [EventDatePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  event = input.required<Event>();
  participated = input(false);
  participate = output<Event>();
}
