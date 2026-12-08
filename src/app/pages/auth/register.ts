import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { FieldError } from '../../shared/components/field-error';

const minAge = (min: number) => (c: AbstractControl) => {
  if (!c.value) return null;
  const limit = new Date();
  limit.setFullYear(limit.getFullYear() - min);
  return new Date(c.value) <= limit ? null : { minAge: true };
};
const hasDigit = (c: AbstractControl) => (/\d/.test(c.value) ? null : { noDigit: true });
const NAME = /^[A-Za-zÀ-ÿ' -]+$/;

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, FieldError],
  template: `
    <section class="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-12">
      <form [formGroup]="form" (ngSubmit)="submit()" class="glass w-full animate-fade-up space-y-4 rounded-3xl p-8">
        <h1 class="font-title text-3xl font-bold">Créer un compte</h1>
        <p class="text-sm opacity-70">Les champs marqués * sont obligatoires.</p>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <input formControlName="firstName" placeholder="Prénom *" class="input" />
            <app-field-error [control]="form.controls.firstName" />
          </div>
          <div>
            <input formControlName="lastName" placeholder="Nom *" class="input" />
            <app-field-error [control]="form.controls.lastName" />
          </div>
        </div>

        <div>
          <input formControlName="email" type="email" placeholder="Email *" class="input" />
          <app-field-error [control]="form.controls.email" />
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
<div>
  <label for="phone" class="mb-1 block text-xs font-semibold opacity-70">Téléphone *</label>
  <input id="phone" formControlName="phone" type="tel" placeholder="8 chiffres" class="input" />
  <app-field-error [control]="form.controls.phone" />
</div>
<div>
  <label for="birthDate" class="mb-1 block text-xs font-semibold opacity-70">Date de naissance *</label>
  <input id="birthDate" formControlName="birthDate" type="date" [max]="today" class="input" />
  <app-field-error [control]="form.controls.birthDate" />
</div>
        </div>

        <div>
          <select formControlName="district" class="input">
            <option value="" disabled>Quartier *</option>
            @for (d of districts; track d) { <option [value]="d">{{ d }}</option> }
          </select>
          <app-field-error [control]="form.controls.district" />
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <input formControlName="password" type="password" placeholder="Mot de passe *" class="input" />
            <app-field-error [control]="form.controls.password" />
          </div>
          <div>
            <input formControlName="confirm" type="password" placeholder="Confirmer *" class="input" />
            <app-field-error [control]="form.controls.confirm" />
          </div>
        </div>

        <fieldset formGroupName="notifs" class="space-y-2 text-sm">
          <legend class="mb-1 font-semibold">Je veux être informé(e) de :</legend>
          <label class="flex items-center gap-2"><input type="checkbox" formControlName="alerts" class="accent-teal-400" /> Signalements urgents</label>
          <label class="flex items-center gap-2"><input type="checkbox" formControlName="events" class="accent-teal-400" /> Nouveaux événements</label>
          <label class="flex items-center gap-2"><input type="checkbox" formControlName="shops" class="accent-teal-400" /> Pharmacie de garde</label>
        </fieldset>

        <div>
          <label class="flex items-center gap-2 text-sm">
            <input type="checkbox" formControlName="terms" class="accent-teal-400" />
            J'accepte les conditions d'utilisation *
          </label>
          <app-field-error [control]="form.controls.terms" />
        </div>

        <button class="btn w-full">S'inscrire</button>
        <p class="text-center text-sm">
          Déjà inscrit ? <a routerLink="/login" class="font-semibold text-turquoise">Se connecter</a>
        </p>
      </form>
    </section>
  `,
})
export class Register {
  private auth = inject(AuthService);
  private router = inject(Router);

  today = new Date().toISOString().split('T')[0];
  districts = ['Centre-ville', 'Quartier Nord', 'Quartier Sud', 'Quartier Est', 'Quartier Ouest', 'Zone industrielle'];

  form = inject(FormBuilder).nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2), Validators.pattern(NAME)]],
    lastName: ['', [Validators.required, Validators.minLength(2), Validators.pattern(NAME)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
    birthDate: ['', [Validators.required, minAge(16)]],
    district: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6), hasDigit]],
    confirm: [
      '',
      [
        Validators.required,
        (c: AbstractControl) =>
          c.value === c.parent?.get('password')?.value ? null : { mismatch: true },
      ],
    ],
    notifs: inject(FormBuilder).nonNullable.group({ alerts: true, events: true, shops: false }),
    terms: [false, Validators.requiredTrue],
  });

  constructor() {
    this.form.controls.password.valueChanges.subscribe(() =>
      this.form.controls.confirm.updateValueAndValidity(),
    );
  }

  submit() {
    if (this.form.invalid) return this.form.markAllAsTouched();
    const { confirm, terms, firstName, lastName, ...rest } = this.form.getRawValue();
    this.auth.register({ ...rest, name: `${firstName} ${lastName}` }).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (e) => console.error('Erreur register', e),
    });
  }
}