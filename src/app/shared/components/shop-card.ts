import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Shop } from '../../models/shop';
import { StatusBadge } from './status-badge';

@Component({
  selector: 'app-shop-card',
  imports: [RouterLink, StatusBadge],
  template: `
    <a [routerLink]="['/shops', shop().id]"
       class="block overflow-hidden rounded-2xl border border-night/10 dark:border-white/10 bg-white/60 dark:bg-white/5 backdrop-blur transition hover:-translate-y-1 hover:shadow-lg">
      <img [src]="shop().image" [alt]="shop().name" class="h-40 w-full object-cover" />
      <div class="p-4 space-y-2">
        <div class="flex items-start justify-between gap-2">
          <h3 class="font-title font-semibold text-night dark:text-cream">{{ shop().name }}</h3>
          <app-status-badge [status]="status()" />
        </div>
        <p class="text-sm text-night/60 dark:text-cream/60">{{ shop().category }} · {{ shop().openTime }} - {{ shop().closeTime }}</p>
      </div>
    </a>
  `,
})
export class ShopCard {
  shop = input.required<Shop>();
  status = computed(() => {
    const { openTime, closeTime } = this.shop();
    const now = new Date().getHours() * 60 + new Date().getMinutes();
    const toMin = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3);
    if (now < toMin(openTime) || now >= toMin(closeTime)) return 'closed';
    return toMin(closeTime) - now <= 60 ? 'soon' : 'open';
  });
}