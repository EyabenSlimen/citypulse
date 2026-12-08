import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { FieldError } from '../../shared/components/field-error';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, FieldError],
  template: `
    <section class="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-12">
      <form [formGroup]="form" (ngSubmit)="submit()" class="glass w-full animate-fade-up space-y-4 rounded-3xl p-8">
        <h1 class="font-title text-3xl font-bold">Connexion</h1>
        <div>
          <input formControlName="email" type="email" placeholder="Email" class="input" />
          <app-field-error [control]="form.controls.email" />
        </div>
        <div>
          <input formControlName="password" type="password" placeholder="Mot de passe" class="input" />
          <app-field-error [control]="form.controls.password" />
        </div>
        @if (error()) { <p class="text-sm text-red-500">{{ error() }}</p> }
        <button class="btn">Se connecter</button>
        <p class="text-center text-sm">
          Pas de compte ? <a routerLink="/register" class="font-semibold text-turquoise">S'inscrire</a>
        </p>
      </form>
    </section>
  `,
})
export class Login {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  error = signal('');

  form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  submit() {
    if (this.form.invalid) return this.form.markAllAsTouched();
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe((u) =>
      u
        ? this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') ?? '/')
        : this.error.set('Email ou mot de passe incorrect'),
    );
  }
}