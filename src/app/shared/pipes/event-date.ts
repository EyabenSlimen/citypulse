import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'eventDate' })
export class EventDatePipe implements PipeTransform {
  private formatter = new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  transform(value: string | Date | null | undefined): string {
    if (!value) return 'Date non définie';

    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return 'Date invalide';

    return this.formatter.format(date);
  }
}
