import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { Event } from '../../../models/event.model';
import { EventParticipationService } from '../../../core/services/event-participation';
import { EventDatePipe } from '../../../shared/pipes/event-date';

@Component({
  selector: 'app-event-detail',
  imports: [EventDatePipe, RouterLink],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css',
})
export class EventDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private eventService = inject(EventService);
  private participation = inject(EventParticipationService);

  event = signal<Event | null>(null);
  error = signal('');
  participated = signal(false);
  participationError = signal('');

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.eventService.getById(id).subscribe({
      next: (data) => {
        this.event.set(data);
        this.participated.set(this.participation.has(data.id));
      },
      error: () => this.error.set('Événement introuvable.'),
    });
  }

  participate(): void {
    const current = this.event();
    if (!current || !this.participation.mark(current.id)) return;

    this.participated.set(true);
    this.participationError.set('');
    const updated = { ...current, participants: current.participants + 1 };
    this.eventService.update(current.id, updated).subscribe({
      next: (saved) => this.event.set(saved),
      error: () => {
        this.participation.unmark(current.id);
        this.participated.set(false);
        this.participationError.set('La participation n’a pas pu être enregistrée. Réessayez.');
      },
    });
  }
}
