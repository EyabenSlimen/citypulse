import { Component, input } from '@angular/core';

@Component({
  selector: 'app-status-badge',
  template: `
    <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium bg-night/5 dark:bg-white/10">
      <span class="h-2 w-2 rounded-full" [class]="dots[status()]"></span>{{ labels[status()] }}
    </span>
  `,
})
export class StatusBadge {
  status = input.required<'open' | 'soon' | 'closed'>();
  dots = { open: 'bg-green-500 animate-pulse', soon: 'bg-sunset', closed: 'bg-red-500' };
  labels = { open: 'Ouvert', soon: 'Bientôt fermé', closed: 'Fermé' };
}