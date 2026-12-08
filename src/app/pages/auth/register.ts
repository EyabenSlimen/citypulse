import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { FieldError } from '../../shared/components/field-error';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, FieldError],
  template: `
    <section class="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <form [formGroup]="form" (ngSubmit)="submit()" class="glass w-full animate-fade-up space-y-4 rounded-3xl p-8">
        <h1 class="font-title text-3xl font-bold">Créer un compte</h1>
        <div>
          <input formControlName="name" placeholder="Nom" class="input" />
          <app-field-error [control]="form.controls.name" />
        </div>
        <div>
          <input formControlName="email" type="email" placeholder="Email" class="input" />
          <app-field-error [control]="form.controls.email" />
        </div>
        <div>
          <input formControlName="password" type="password" placeholder="Mot de passe" class="input" />
          <app-field-error [control]="form.controls.password" />
        </div>
        <div>
          <input formControlName="confirm" type="password" placeholder="Confirmer le mot de passe" class="input" />
          <app-field-error [control]="form.controls.confirm" />
        </div>
        <button class="btn">S'inscrire</button>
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

  form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirm: [
      '',
      [
        Validators.required,
        (c: AbstractControl) =>
          c.value === c.parent?.get('password')?.value ? null : { mismatch: true },
      ],
    ],
  });

  constructor() {
    this.form.controls.password.valueChanges.subscribe(() =>
      this.form.controls.confirm.updateValueAndValidity(),
    );
  }

  submit() {
    if (this.form.invalid) return this.form.markAllAsTouched();
    const { confirm, ...data } = this.form.getRawValue();
    this.auth.register(data).subscribe(() => this.router.navigateByUrl('/'));
  }
}