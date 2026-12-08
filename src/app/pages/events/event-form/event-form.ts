import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EventService } from '../../../core/services/event.service';
import { futureDate } from '../../../shared/validators/future-date.validator';
import { notBlank } from '../../../shared/validators/no-forbidden-words.validator';
import { Event } from '../../../models/event.model';

@Component({
  selector: 'app-event-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './event-form.html',
  styleUrl: './event-form.css',
})
export class EventForm {
  private fb = inject(FormBuilder);
  private eventService = inject(EventService);
  private router = inject(Router);

  submitting = signal(false);
  serverError = signal('');

  categories = ['Concert', 'Marché', 'Exposition', 'Sport', 'Spectacle', 'Autre'];

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(80), notBlank]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(300), notBlank]],
    category: ['', Validators.required],
    date: ['', [Validators.required, futureDate]],
    location: ['', [Validators.required, Validators.minLength(3)]],
    image: ['', [Validators.pattern(/^https?:\/\/.+/)]],
  });

  get f() {
    return this.form.controls;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const newEvent: Omit<Event, 'id'> = {
      title: value.title.trim(),
      description: value.description.trim(),
      category: value.category,
      date: new Date(value.date).toISOString(),
      location: value.location.trim(),
      image: value.image || 'https://picsum.photos/seed/' + encodeURIComponent(value.title.trim()) + '/600/400',
      participants: 0,
    };

    this.submitting.set(true);
    this.eventService.create(newEvent).subscribe({
      next: () => this.router.navigate(['/events']),
      error: () => {
        this.serverError.set("Envoi impossible. L'API est-elle lancée ?");
        this.submitting.set(false);
      },
    });
  }
}
