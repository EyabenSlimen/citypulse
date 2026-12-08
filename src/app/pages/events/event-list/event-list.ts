import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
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

  events = signal<Event[]>([]);
  loading = signal(true);
  error = signal('');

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

  onParticipate(event: Event): void {
    const updated = { ...event, participants: event.participants + 1 };
    this.eventService.update(event.id, updated).subscribe((saved) => {
      this.events.update((list) => list.map((e) => (e.id === saved.id ? saved : e)));
    });
  }
}
