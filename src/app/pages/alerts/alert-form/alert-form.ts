import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AlertService } from '../../../core/services/alert.service';
import { noForbiddenWords, notBlank } from '../../../shared/validators/no-forbidden-words.validator';
import { Alert } from '../../../models/alert.model';

@Component({
  selector: 'app-alert-form',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './alert-form.html',
  styleUrl: './alert-form.css',
})
export class AlertForm {
  private fb = inject(FormBuilder);
  private alertService = inject(AlertService);
  private router = inject(Router);

  submitting = signal(false);
  serverError = signal('');

  types = [
    { value: 'route', label: '🚧 Route bloquée' },
    { value: 'travaux', label: '🛠️ Travaux' },
    { value: 'accident', label: '💥 Accident' },
    { value: 'eau', label: '💧 Coupure d\'eau' },
  ];

  severities = [
    { value: 'faible', label: '🟢 Faible' },
    { value: 'moyenne', label: '🟠 Moyenne' },
    { value: 'urgente', label: '🔴 Urgente' },
  ];

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(80), notBlank, noForbiddenWords(['spam', 'arnaque'])]],
    description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(300), notBlank]],
    type: ['', Validators.required],
    location: ['', [Validators.required, Validators.minLength(3)]],
    severity: ['moyenne', Validators.required],
  });

  get f() {
    return this.form.controls;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const newAlert: Omit<Alert, 'id'> = {
      title: value.title.trim(),
      description: value.description.trim(),
      type: value.type as Alert['type'],
      location: value.location.trim(),
      severity: value.severity as Alert['severity'],
      createdAt: new Date().toISOString(),
    };

    this.submitting.set(true);
    this.alertService.create(newAlert).subscribe({
      next: () => this.router.navigate(['/alerts']),
      error: () => {
        this.serverError.set("Envoi impossible. L'API est-elle lancée ?");
        this.submitting.set(false);
      },
    });
  }
}
