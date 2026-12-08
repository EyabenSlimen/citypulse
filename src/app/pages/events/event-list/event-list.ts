import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { EventParticipationService } from '../../../core/services/event-participation';
import { EventCard } from '../../../shared/components/event-card/event-card';
import { SearchBar } from '../../../shared/components/search-bar/search-bar';
import { Event } from '../../../models/event.model';

@Component({
  selector: 'app-event-list',
  imports: [EventCard, RouterLink, SearchBar],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList implements OnInit {
  private eventService = inject(EventService);
  private participation = inject(EventParticipationService);

  events = signal<Event[]>([]);
  loading = signal(true);
  error = signal('');
  participationError = signal('');
  participatedEventIds = signal<number[]>(this.participation.list());

  searchTerm = signal('');
  selectedCategory = signal('');

  categories = computed(() => [...new Set(this.events().map((e) => e.category))].sort());

  filteredEvents = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const cat = this.selectedCategory();
    return this.events().filter((e) => {
      const matchesText =
        !term ||
        e.title.toLowerCase().includes(term) ||
        e.location.toLowerCase().includes(term) ||
        e.description.toLowerCase().includes(term);
      const matchesCategory = !cat || e.category === cat;
      return matchesText && matchesCategory;
    });
  });

  ngOnInit(): void {
    this.eventService.getAll().subscribe({
      next: (data) => {
        this.events.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set("Impossible de charger les événements. L'API est-elle lancée ?");
        this.loading.set(false);
      },
    });
  }

  hasParticipated(eventId: number): boolean {
    return this.participatedEventIds().includes(eventId);
  }

  onParticipate(event: Event): void {
    if (!this.participation.mark(event.id)) return;

    this.participatedEventIds.update((ids) => [...ids, event.id]);
    this.participationError.set('');

    const updated = { ...event, participants: event.participants + 1 };
    this.eventService.update(event.id, updated).subscribe({
      next: (saved) => this.events.update((list) => list.map((e) => (e.id === saved.id ? saved : e))),
      error: () => {
        this.participation.unmark(event.id);
        this.participatedEventIds.update((ids) => ids.filter((id) => id !== event.id));
        this.participationError.set('La participation n’a pas pu être enregistrée. Réessayez.');
      },
    });
  }
}