import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShopService } from '../../core/services/shop';
import { Shop } from '../../models/shop';
import { ShopCard } from '../../shared/components/shop-card';

@Component({
  selector: 'app-shop-list',
  imports: [ShopCard],
  template: `
    <section class="mx-auto max-w-6xl px-4 py-12">
      <h1 class="font-title text-4xl font-bold">Les commerces <span class="text-gradient">en direct</span></h1>
      <p class="mb-8 mt-2 opacity-60">Qui est ouvert, là, maintenant ? Réponse ici.</p>

      <div class="glass mb-2 flex flex-wrap items-center gap-3 rounded-2xl p-4">
        <input class="input min-w-48 flex-1" placeholder="Rechercher un commerce..."
               (input)="query.set($any($event.target).value)" />
        <select class="input w-auto" (change)="category.set($any($event.target).value)">
          <option value="">Toutes les catégories</option>
          @for (c of categories(); track c) {
            <option [value]="c">{{ c }}</option>
          }
        </select>
        <button (click)="onlyOpen.set(!onlyOpen())"
                [class]="chip + (onlyOpen() ? ' bg-turquoise text-night' : ' glass')">Ouvert maintenant</button>
        <button (click)="onlyDuty.set(!onlyDuty())"
                [class]="chip + (onlyDuty() ? ' bg-turquoise text-night' : ' glass')">Pharmacie de garde</button>
      </div>
      <p class="mb-6 text-sm opacity-60">{{ filtered().length }} résultat(s)</p>

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        @for (s of filtered(); track s.id) {
          <app-shop-card [shop]="s" class="animate-fade-up" [style.animation-delay.ms]="$index * 80" />
        } @empty {
          <p class="opacity-60">Aucun commerce ne correspond à votre recherche.</p>
        }
      </div>
    </section>
  `,
})
export class ShopList {
  shops = toSignal(inject(ShopService).getAll(), { initialValue: [] as Shop[] });

  query = signal('');
  category = signal('');
  onlyOpen = signal(false);
  onlyDuty = signal(false);
  chip = 'rounded-full px-4 py-2 text-sm font-medium transition';

  categories = computed(() => [...new Set(this.shops().map((s) => s.category))]);

  filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    const now = new Date().toTimeString().slice(0, 5);
    return this.shops().filter(
      (s) =>
        s.name.toLowerCase().includes(q) &&
        (!this.category() || s.category === this.category()) &&
        (!this.onlyOpen() || (s.openTime <= now && now < s.closeTime)) &&
        (!this.onlyDuty() || s.onDuty),
    );
  });
}