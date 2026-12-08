import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth';

@Injectable({ providedIn: 'root' })
export class EventParticipationService {
  private auth = inject(AuthService);

  list(): number[] {
    try {
      const parsed: unknown = JSON.parse(localStorage.getItem(this.storageKey()) ?? '[]');
      return Array.isArray(parsed) ? parsed.filter((id): id is number => Number.isInteger(id)) : [];
    } catch {
      return [];
    }
  }

  has(eventId: number): boolean {
    return this.list().includes(eventId);
  }

  mark(eventId: number): boolean {
    const events = this.list();
    if (events.includes(eventId)) return false;
    localStorage.setItem(this.storageKey(), JSON.stringify([...events, eventId]));
    return true;
  }

  unmark(eventId: number): void {
    localStorage.setItem(
      this.storageKey(),
      JSON.stringify(this.list().filter((id) => id !== eventId)),
    );
  }

  private storageKey(): string {
    return 'citypulse:participated-events:' + (this.auth.user()?.id ?? 'guest');
  }
}