import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, of, switchMap } from 'rxjs';
import { ShopService } from '../../core/services/shop';
import { FallbackImg } from '../../shared/directives/fallback-img';

@Component({
  selector: 'app-shop-detail',
  imports: [RouterLink, FallbackImg],
  template: `
    <section class="mx-auto max-w-5xl px-4 py-8">
      <a routerLink="/shops" class="text-sm text-turquoise hover:underline">&larr; Retour aux commerces</a>

      @if (shop(); as s) {
        @let d = day()!;
        <article class="animate-fade-up mt-4 space-y-6">
          <div class="relative h-72 overflow-hidden rounded-3xl sm:h-96">
            <img [src]="s.image" [alt]="s.name" appFallbackImg class="h-full w-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent"></div>
            <div class="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 text-cream">
              <div>
                <p class="text-sm font-medium uppercase tracking-widest text-turquoise">{{ s.category }}</p>
                <h1 class="font-title text-3xl font-bold sm:text-5xl">{{ s.name }}</h1>
              </div>
              @if (s.onDuty) {
                <span class="rounded-full bg-sunset px-3 py-1 text-xs font-bold text-night">💊 Pharmacie de garde</span>
              }
            </div>
          </div>

          <div class="glass space-y-6 p-6">
            <p class="text-lg opacity-80">{{ s.description }}</p>

            <div class="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold"
                 [class]="d.open ? 'bg-green-500/15 text-green-600 dark:text-green-400' : 'bg-red-500/15 text-red-600 dark:text-red-400'">
              <span class="h-2.5 w-2.5 animate-pulse rounded-full" [class]="d.open ? 'bg-green-500' : 'bg-red-500'"></span>
              {{ d.open ? 'Ouvert maintenant, ferme à ' + s.closeTime : 'Fermé, ouvre à ' + s.openTime }}
            </div>

            <div class="grid gap-4 sm:grid-cols-3">
              @for (i of infos(); track i.label) {
                <div class="rounded-xl bg-night/5 p-4 transition hover:-translate-y-1 hover:bg-turquoise/10 dark:bg-white/5">
                  <p class="text-2xl">{{ i.icon }}</p>
                  <p class="mt-2 text-xs uppercase tracking-widest opacity-60">{{ i.label }}</p>
                  <p class="font-medium">{{ i.value }}</p>
                </div>
              }
            </div>

            <a [href]="'tel:' + s.phone"
               class="inline-block rounded-full bg-turquoise px-6 py-3 font-semibold text-night transition hover:scale-105 hover:brightness-110">
              Appeler le commerce
            </a>
          </div>
        </article>
      } @else {
        <p class="mt-6 opacity-60">Commerce introuvable.</p>
      }
    </section>
  `,
})
export class ShopDetail {
  private route = inject(ActivatedRoute);
  private service = inject(ShopService);

  shop = toSignal(
    this.route.paramMap.pipe(
      switchMap((p) => this.service.getById(+p.get('id')!).pipe(catchError(() => of(null)))),
    ),
  );

  infos = computed(() => {
    const s = this.shop();
    return s
      ? [
          { icon: '🕐', label: 'Horaires', value: `${s.openTime} - ${s.closeTime}` },
          { icon: '📍', label: 'Adresse', value: s.address },
          { icon: '📞', label: 'Téléphone', value: s.phone },
        ]
      : [];
  });

  day = computed(() => {
    const s = this.shop();
    if (!s) return null;
    const now = new Date().toTimeString().slice(0, 5);
    return { open: now >= s.openTime && now < s.closeTime };
  });
}