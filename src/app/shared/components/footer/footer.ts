import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pulse } from '../../directives/pulse';
@Component({
  selector: 'app-footer',
  imports: [RouterLink, Pulse],
  template: `
    <footer class="glass mt-16 border-t border-night/10 dark:border-white/10">
      <div class="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
        <div>
          <p class="font-title text-xl font-bold">City<span class="text-gradient">Pulse</span></p>
          <p class="mt-2 max-w-xs text-sm opacity-70">
            Le pouls de votre ville : commerces, événements et signalements en direct.
          </p>
          <p class="mt-4 inline-flex items-center gap-2 rounded-full bg-night/5 px-3 py-1 text-xs dark:bg-white/10">
            <span appPulse="open"></span>Tous les services en ligne
          </p>
        </div>

        @for (col of columns; track col.title) {
          <nav>
            <h3 class="font-title text-sm font-semibold">{{ col.title }}</h3>
            <ul class="mt-3 space-y-2 text-sm opacity-70">
              @for (l of col.links; track l.path) {
                <li><a [routerLink]="l.path" class="transition hover:text-turquoise">{{ l.label }}</a></li>
              }
            </ul>
          </nav>
        }
      </div>

      <div class="border-t border-night/10 py-4 text-center text-xs opacity-60 dark:border-white/10">
        © {{ year }} CityPulse · Projet universitaire Angular
      </div>
    </footer>
  `,
})
export class Footer {
  year = new Date().getFullYear();
  columns = [
    {
      title: 'Explorer',
      links: [
        { label: 'Commerces', path: '/shops' },
        { label: 'Événements', path: '/events' },
        { label: 'Signalements', path: '/alerts' },
      ],
    },
    {
      title: 'Compte',
      links: [
        { label: 'Connexion', path: '/login' },
        { label: 'Inscription', path: '/register' },
      ],
    },
  ];
}