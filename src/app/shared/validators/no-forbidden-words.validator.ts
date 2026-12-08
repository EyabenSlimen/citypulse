import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noForbiddenWords(words: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '').toLowerCase();
    const found = words.find((word) => value.includes(word.toLowerCase()));
    return found ? { forbiddenWord: { word: found } } : null;
  };
}

export function notBlank(control: AbstractControl): ValidationErrors | null {
  const value = String(control.value ?? '');
  return value.length > 0 && value.trim().length === 0 ? { blank: true } : null;
}
