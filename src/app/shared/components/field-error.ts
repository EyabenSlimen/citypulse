import { Component, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-field-error',
  template: `
    @if (control().touched && control().errors; as e) {
      <small class="mt-1 block text-red-500">
        @if (e['required']) { Champ obligatoire }
        @else if (e['email']) { Email invalide }
        @else if (e['minlength']) { Minimum {{ e['minlength'].requiredLength }} caractères }
        @else if (e['mismatch']) { Les mots de passe ne correspondent pas }
      </small>
    }
  `,
})
export class FieldError {
  control = input.required<AbstractControl>();
}