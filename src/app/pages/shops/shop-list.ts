import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShopService } from '../../core/services/shop';
import { ShopCard } from '../../shared/components/shop-card';

@Component({
  selector: 'app-shop-list',
  imports: [ShopCard],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-10">
      <h1 class="font-title text-3xl font-semibold text-night dark:text-cream mb-6">Commerces</h1>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (s of shops(); track s.id) {
          <app-shop-card [shop]="s" />
        } @empty {
          <p class="text-night/60 dark:text-cream/60">Aucun commerce.</p>
        }
      </div>
    </section>
  `,
})
export class ShopList {
  shops = toSignal(inject(ShopService).getAll(), { initialValue: [] });
}