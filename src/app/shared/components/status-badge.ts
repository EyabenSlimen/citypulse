import { Component, input } from '@angular/core';
import { Pulse } from '../directives/pulse';

@Component({
  selector: 'app-status-badge',
  imports: [Pulse],
  template: `
    <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-night/5 dark:bg-white/10">
      <span [appPulse]="status()"></span>{{ labels[status()] }}
    </span>
  `,
})
export class StatusBadge {
  status = input.required<'open' | 'soon' | 'closed'>();
  labels = { open: 'Ouvert', soon: 'Bientôt fermé', closed: 'Fermé' };
}