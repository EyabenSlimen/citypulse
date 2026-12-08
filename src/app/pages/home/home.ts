import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { catchError, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Shop } from '../../models/shop';
import { Pulse } from '../../shared/directives/pulse';
import { StatusBadge } from '../../shared/components/status-badge';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Pulse, StatusBadge],
  template: `
    @if (alerts().length) {
      <div class="overflow-hidden border-y border-sunset/30 bg-sunset/10 py-2 text-sm">
        <div class="flex w-max animate-marquee gap-12">
          @for (a of [...alerts(), ...alerts()]; track $index) {
            <span class="flex items-center gap-2 whitespace-nowrap">
              <span [appPulse]="a.severity === 'urgente' ? 'closed' : 'soon'"></span>{{ a.title }}
            </span>
          }
        </div>
      </div>
    }

    <section class="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-2">
      <div class="animate-fade-up">
        <p class="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium">
          <span appPulse="open"></span>{{ greeting() }} · <span class="capitalize">{{ today() }}</span>
        </p>
        <h1 class="mt-5 font-title text-5xl font-bold leading-tight sm:text-6xl">
          Votre ville,<br /><span class="text-gradient">en direct.</span>
        </h1>
        <p class="mt-4 max-w-md opacity-70">
          Commerces ouverts, événements et incidents : tout ce qui se passe maintenant, au même endroit.
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <a routerLink="/shops"
             class="rounded-xl bg-turquoise px-6 py-2.5 font-medium text-night transition hover:-translate-y-0.5">
            Voir les commerces
          </a>
          <a routerLink="/events" class="glass rounded-xl px-6 py-2.5 font-medium transition hover:-translate-y-0.5">
            Événements
          </a>
        </div>
      </div>

      <div class="glass animate-float rounded-3xl p-6">
        <div class="relative mb-5 h-36 overflow-hidden rounded-2xl">
          <img src="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85" alt="Vue urbaine au crépuscule" loading="lazy" class="h-full w-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-night/75 via-night/10 to-transparent" aria-hidden="true"></div>
          <p class="absolute bottom-3 left-4 text-sm font-semibold text-cream">La ville en mouvement</p>
        </div>
        <div class="flex items-center justify-between">
          <span class="flex items-center gap-2 font-title text-lg font-semibold"><span appPulse="open"></span>En ce moment</span>
          <span class="font-title text-3xl font-bold text-gradient">{{ hhmm() }}</span>
        </div>

        <h3 class="mt-6 flex items-center gap-2 font-title text-base font-semibold">
          <span class="h-4 w-1 rounded-full bg-turquoise"></span>Commerces ouverts
        </h3>
        @for (s of openShops().slice(0, 4); track s.id) {
          <a [routerLink]="['/shops', s.id]" class="mt-3 flex items-center justify-between transition hover:translate-x-1">
            <span class="flex items-center gap-2"><span appPulse="open"></span>{{ s.name }}</span>
            <span class="text-sm opacity-60">jusqu'à {{ s.closeTime }}</span>
          </a>
        } @empty {
          <p class="mt-3 text-sm opacity-60">Tout est fermé pour le moment.</p>
        }

        <h3 class="mt-6 flex items-center gap-2 font-title text-base font-semibold">
          <span class="h-4 w-1 rounded-full bg-sunset"></span>Signalements
        </h3>
        @for (a of alerts().slice(0, 3); track $index) {
          <p class="mt-3 flex items-center gap-2"><span appPulse="closed"></span>{{ a.title }}</p>
        } @empty {
          <p class="mt-3 text-sm opacity-60">Aucun incident signalé.</p>
        }
      </div>
    </section>

    <section class="mx-auto grid max-w-6xl gap-4 px-4 md:grid-cols-[auto_1fr]">
      <div class="glass flex items-center gap-5 rounded-2xl p-6">
        <div class="relative h-28 w-28">
          <svg viewBox="0 0 120 120" class="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" stroke-width="10" class="opacity-10" />
            <circle cx="60" cy="60" r="52" fill="none" stroke="#2DD4BF" stroke-width="10" stroke-linecap="round"
                    class="transition-all duration-1000" [style.stroke-dasharray]="pct() * 3.27 + ' 327'" />
          </svg>
          <span class="absolute inset-0 grid place-items-center font-title text-2xl font-bold">{{ pct() }}%</span>
        </div>
        <p class="max-w-[9rem] text-sm opacity-70">
          <b class="font-title text-base opacity-100">Pouls de la ville</b><br />
          {{ openShops().length }} commerces ouverts sur {{ shops().length }}
        </p>
      </div>

      <div class="grid grid-cols-3 gap-4">
        @for (s of stats(); track s.label) {
          <div class="glass rounded-2xl p-5 transition hover:-translate-y-1">
            <p class="font-title text-4xl font-bold text-gradient">{{ s.value }}</p>
            <p class="mt-1 text-sm opacity-70">{{ s.label }}</p>
          </div>
        }
      </div>
    </section>

    @if (openShops().length) {
      <section class="mx-auto max-w-6xl px-4 pt-10">
        <h2 class="font-title text-xl font-semibold">Ouverts maintenant</h2>
        <div class="mt-4 flex snap-x gap-4 overflow-x-auto pb-2">
          @for (s of openShops().slice(0, 8); track s.id) {
            <a [routerLink]="['/shops', s.id]"
               class="glass w-56 shrink-0 snap-start overflow-hidden rounded-2xl transition hover:-translate-y-1">
              <img [src]="s.image" [alt]="s.name" class="h-28 w-full object-cover" />
              <div class="space-y-2 p-4">
                <p class="truncate font-title font-semibold">{{ s.name }}</p>
                <app-status-badge status="open" />
              </div>
            </a>
          }
        </div>
      </section>
    }

    <section class="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2">
      <div class="glass rounded-2xl p-6">
        <h2 class="font-title text-lg font-semibold">À venir</h2>
        @for (e of upcoming().slice(0, 3); track e.title) {
          <a routerLink="/events" class="mt-4 flex items-center gap-4">
            <span class="w-12 rounded-xl bg-turquoise/20 py-1 text-center font-title text-sm font-bold">
              {{ e.date.slice(8, 10) }}<br /><span class="text-xs font-normal">/{{ e.date.slice(5, 7) }}</span>
            </span>
            <span><b>{{ e.title }}</b><br /><span class="text-sm opacity-60">{{ e.location }}</span></span>
          </a>
        } @empty {
          <p class="mt-3 text-sm opacity-60">Aucun événement prévu.</p>
        }
      </div>

      <div class="glass rounded-2xl p-6">
        <h2 class="font-title text-lg font-semibold">Pharmacie de garde</h2>
        @for (s of duty(); track s.id) {
          <a [routerLink]="['/shops', s.id]" class="mt-4 block">
            <b>{{ s.name }}</b><br /><span class="text-sm opacity-60">{{ s.address }} · {{ s.phone }}</span>
          </a>
        } @empty {
          <p class="mt-3 text-sm opacity-60">Aucune pharmacie de garde aujourd'hui.</p>
        }
      </div>
    </section>
  `,
})
export class Home {
  private http = inject(HttpClient);
  private load = <T>(path: string) =>
    toSignal(this.http.get<T[]>(`${environment.apiUrl}/${path}`).pipe(catchError(() => of([] as T[]))), {
      initialValue: [] as T[],
    });

  shops = this.load<Shop>('shops');
  events = this.load<{ title: string; date: string; location: string }>('events');
  alerts = this.load<{ title: string; severity: string }>('alerts');

  now = signal(new Date());
  hhmm = computed(() => this.now().toTimeString().slice(0, 5));
  today = computed(() =>
    this.now().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
  );
  greeting = computed(() => {
    const h = this.now().getHours();
    return h < 12 ? 'Bonjour' : h < 18 ? 'Bon après-midi' : 'Bonsoir';
  });
  openShops = computed(() => this.shops().filter((s) => s.openTime <= this.hhmm() && this.hhmm() < s.closeTime));
  duty = computed(() => this.shops().filter((s) => s.onDuty));
  upcoming = computed(() =>
    this.events()
      .filter((e) => new Date(e.date) >= this.now())
      .sort((a, b) => a.date.localeCompare(b.date)),
  );
  pct = computed(() => (this.shops().length ? Math.round((this.openShops().length / this.shops().length) * 100) : 0));
  stats = computed(() => [
    { label: 'Pharmacies de garde', value: this.duty().length },
    { label: 'Événements à venir', value: this.upcoming().length },
    { label: 'Signalements', value: this.alerts().length },
  ]);

  constructor() {
    const timer = setInterval(() => this.now.set(new Date()), 30000);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}
