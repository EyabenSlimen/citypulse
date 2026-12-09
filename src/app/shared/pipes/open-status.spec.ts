import { OpenStatusPipe } from './open-status';
import { Shop } from '../../models/shop';

describe('OpenStatusPipe', () => {
  const pipe = new OpenStatusPipe();
  const shop = { openTime: '08:00', closeTime: '20:00' } as Shop;
  const at = (h: string) => vi.setSystemTime(new Date(`2026-12-09T${h}:00`));

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('fermé avant l’ouverture', () => {
    at('07:00');
    expect(pipe.transform(shop)).toBe('closed');
  });

  it('ouvert en journée', () => {
    at('12:00');
    expect(pipe.transform(shop)).toBe('open');
  });

  it('bientôt fermé à moins d’1h', () => {
    at('19:30');
    expect(pipe.transform(shop)).toBe('soon');
  });

  it('fermé à l’heure de fermeture', () => {
    at('20:00');
    expect(pipe.transform(shop)).toBe('closed');
  });
});