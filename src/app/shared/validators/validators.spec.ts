import { FormControl } from '@angular/forms';
import { noForbiddenWords, notBlank } from './no-forbidden-words.validator';
import { futureDate } from './future-date.validator';

describe('Validateurs personnalisés', () => {
  describe('noForbiddenWords', () => {
    const validator = noForbiddenWords(['spam', 'arnaque']);

    it('accepte un texte sans mot interdit', () => {
      expect(validator(new FormControl('Route barrée'))).toBeNull();
    });

    it('refuse un mot interdit, même en majuscules', () => {
      expect(validator(new FormControl('Une ARNAQUE !'))).toEqual({
        forbiddenWord: { word: 'arnaque' },
      });
    });
  });

  describe('notBlank', () => {
    it('accepte un champ vide (required s\'en occupe)', () => {
      expect(notBlank(new FormControl(''))).toBeNull();
    });

    it('refuse un texte fait seulement d\'espaces', () => {
      expect(notBlank(new FormControl('     '))).toEqual({ blank: true });
    });

    it('accepte un texte normal', () => {
      expect(notBlank(new FormControl('Bonjour'))).toBeNull();
    });
  });

  describe('futureDate', () => {
    it('accepte un champ vide', () => {
      expect(futureDate(new FormControl(''))).toBeNull();
    });

    it('refuse une date passée', () => {
      expect(futureDate(new FormControl('2000-01-01T10:00'))).toEqual({ pastDate: true });
    });

    it('accepte une date future', () => {
      expect(futureDate(new FormControl('2999-01-01T10:00'))).toBeNull();
    });
  });
});
