import { AbstractControl, ValidationErrors } from '@angular/forms';

export function futureDate(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }
  const chosen = new Date(control.value).getTime();
  return chosen > Date.now() ? null : { pastDate: true };
}
