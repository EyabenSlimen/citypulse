import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShopService } from '../../core/services/shop';
import { ShopCard } from '../../shared/components/shop-card';

@Component({
  selector: 'app-shop-list',
  imports: [ShopCard],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-12">
      <h1 class="font-title text-4xl font-bold">Les commerces <span class="text-gradient">en direct</span></h1>
      <p class="mb-8 mt-2 opacity-60">Qui est ouvert, là, maintenant ? Réponse ici.</p>
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (s of shops(); track s.id) {
          <app-shop-card [shop]="s" class="animate-fade-up" [style.animation-delay.ms]="$index * 80" />
        } @empty {
          <p class="opacity-60">Aucun commerce.</p>
        }
      </div>
    </section>
  `,
})
export class ShopList {
  shops = toSignal(inject(ShopService).getAll(), { initialValue: [] });
}