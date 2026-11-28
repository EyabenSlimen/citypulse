import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shop } from '../../models/shop';
import { StatusBadge } from './status-badge';

@Component({
  selector: 'app-shop-card',
  imports: [RouterLink, StatusBadge],
  template: `
    <a [routerLink]="['/shops', shop().id]"
       class="glass group block overflow-hidden transition duration-300 hover:-translate-y-2 hover:rotate-1 hover:shadow-2xl hover:shadow-turquoise/20">
      <div class="relative h-44 overflow-hidden">
        <img [src]="shop().image" [alt]="shop().name" class="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        <span class="absolute left-3 top-3 -rotate-3 rounded-lg bg-sunset px-2.5 py-1 text-xs font-bold text-night shadow">
          {{ icons[shop().category] ?? '🏪' }} {{ shop().category }}
        </span>
      </div>
      <div class="space-y-2 p-4">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-title font-semibold">{{ shop().name }}</h3>
          <app-status-badge [status]="status()" />
        </div>
        <p class="text-sm opacity-60">{{ shop().openTime }} - {{ shop().closeTime }}</p>
        <span class="inline-block text-sm font-medium text-turquoise transition group-hover:translate-x-1">Voir le commerce &rarr;</span>
      </div>
    </a>
  `,
})
export class ShopCard {
  shop = input.required<Shop>();
  icons: Record<string, string> = { Boulangerie: '🥖', Pharmacie: '💊', Café: '☕', Librairie: '📚' };

  status = computed(() => {
    const { openTime, closeTime } = this.shop();
    const now = new Date().getHours() * 60 + new Date().getMinutes();
    const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
    if (now < toMin(openTime) || now >= toMin(closeTime)) return 'closed';
    return toMin(closeTime) - now <= 60 ? 'soon' : 'open';
  });
}