import { Component, computed, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl } from '@angular/forms';
import { startWith, switchMap } from 'rxjs';

@Component({
  selector: 'app-field-error',
  template: `
    @if (message()) {
      <p class="mt-1 text-sm text-red-400">{{ message() }}</p>
    }
  `,
})
export class FieldError {
  control = input.required<AbstractControl>();

  private changes = toSignal(
    toObservable(this.control).pipe(switchMap((c) => c.events.pipe(startWith(null)))),
  );

  message = computed(() => {
    this.changes();
    const c = this.control();
    if (!c.invalid || !(c.touched || c.dirty)) return '';
    const e = c.errors!;
    if (e['required']) return 'Ce champ est obligatoire.';
    if (e['email']) return 'Email invalide (ex : nom@mail.com).';
    if (e['minlength']) return `Minimum ${e['minlength'].requiredLength} caractères.`;
    if (e['maxlength']) return `Maximum ${e['maxlength'].requiredLength} caractères.`;
    if (e['min']) return `La valeur doit être supérieure ou égale à ${e['min'].min}.`;
    if (e['mismatch']) return 'Les mots de passe ne correspondent pas.';
    if (e['pattern']) return 'Format invalide.';
if (e['minAge']) return 'Vous devez avoir au moins 16 ans.';
if (e['noDigit']) return 'Le mot de passe doit contenir au moins un chiffre.';
    return '';
  });
}