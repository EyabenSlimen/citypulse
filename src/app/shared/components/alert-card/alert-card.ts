import { Component, inject, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Alert } from '../../../models/alert.model';
import { SeverityBadge } from '../severity-badge/severity-badge';
import { TimeAgoPipe } from '../../pipes/time-ago-pipe';
import { AuthService } from '../../../core/services/auth';

@Component({
  selector: 'app-alert-card',
  imports: [DatePipe, SeverityBadge, TimeAgoPipe],
  templateUrl: './alert-card.html',
  styleUrl: './alert-card.css',
})
export class AlertCard {
  alert = input.required<Alert>();
  remove = output<Alert>();
  isAdmin = inject(AuthService).isAdmin;

  typeIcon(): string {
    switch (this.alert().type) {
      case 'route':
        return 'route';
      case 'travaux':
        return 'travaux';
      case 'accident':
        return 'accident';
      default:
        return 'eau';
    }
  }
}
