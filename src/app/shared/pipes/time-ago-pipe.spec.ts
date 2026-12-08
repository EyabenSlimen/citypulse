import { TimeAgoPipe } from './time-ago-pipe';

describe('TimeAgoPipe', () => {
  const pipe = new TimeAgoPipe();
  const ago = (ms: number) => new Date(Date.now() - ms).toISOString();
  const MIN = 60 * 1000;
  const H = 60 * MIN;
  const D = 24 * H;

  it('renvoie une chaîne vide si la valeur est vide', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });

  it('renvoie une chaîne vide si la date est invalide', () => {
    expect(pipe.transform('pas une date')).toBe('');
  });

  it("affiche « à l'instant » pour moins d'une minute", () => {
    expect(pipe.transform(ago(5000))).toBe("à l'instant");
  });

  it('affiche les minutes', () => {
    expect(pipe.transform(ago(5 * MIN + 2000))).toBe('il y a 5 min');
  });

  it('affiche les heures', () => {
    expect(pipe.transform(ago(2 * H + 5000))).toBe('il y a 2 h');
  });

  it('affiche les jours', () => {
    expect(pipe.transform(ago(3 * D + 5000))).toBe('il y a 3 j');
  });

  it('affiche les mois', () => {
    expect(pipe.transform(ago(45 * D))).toBe('il y a 1 mois');
  });

  it('gère le pluriel des années', () => {
    expect(pipe.transform(ago(400 * D))).toBe('il y a 1 an');
    expect(pipe.transform(ago(800 * D))).toBe('il y a 2 ans');
  });
});
