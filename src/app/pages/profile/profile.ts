import { DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-profile',
  imports: [DatePipe, ReactiveFormsModule],
  templateUrl: './profile.html',
})
export class Profile {
  private auth = inject(AuthService);
  private fb = inject(FormBuilder);

  user = this.auth.user;
  editing = signal(false);
  saving = signal(false);
  message = signal('');
  error = signal('');
  initials = computed(() =>
    (this.user()?.name ?? '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join(''),
  );

  districts = ['Centre-ville', 'Quartier Nord', 'Quartier Sud', 'Quartier Est', 'Quartier Ouest', 'Zone industrielle'];

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    phone: ['', Validators.pattern(/^\d{8}$/)],
    district: [''],
    birthDate: [''],
    notifs: this.fb.nonNullable.group({
      alerts: [true],
      events: [true],
      shops: [false],
    }),
  });

  constructor() {
    this.syncForm();
  }

  startEditing(): void {
    this.syncForm();
    this.message.set('');
    this.error.set('');
    this.editing.set(true);
  }

  cancelEditing(): void {
    this.syncForm();
    this.editing.set(false);
    this.error.set('');
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    this.error.set('');
    this.message.set('');

    this.auth.updateProfile(this.form.getRawValue()).subscribe({
      next: () => {
        this.saving.set(false);
        this.editing.set(false);
        this.message.set('Votre profil a été mis à jour.');
      },
      error: () => {
        this.saving.set(false);
        this.error.set('La mise à jour a échoué. Réessayez dans un instant.');
      },
    });
  }

  private syncForm(): void {
    const user = this.user();
    if (!user) return;

    this.form.patchValue({
      name: user.name ?? '',
      phone: user.phone ?? '',
      district: user.district ?? '',
      birthDate: user.birthDate ?? '',
      notifs: {
        alerts: user.notifs?.alerts ?? true,
        events: user.notifs?.events ?? true,
        shops: user.notifs?.shops ?? false,
      },
    });
  }
}