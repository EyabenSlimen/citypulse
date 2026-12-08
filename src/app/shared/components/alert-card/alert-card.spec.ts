import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertCard } from './alert-card';
import { Alert } from '../../../models/alert.model';

describe('AlertCard', () => {
  let fixture: ComponentFixture<AlertCard>;
  let component: AlertCard;

  const mockAlert: Alert = {
    id: 4,
    title: "Coupure d'eau quartier Saint-Paul",
    description: 'Une fuite sur la canalisation principale',
    type: 'eau',
    location: 'Quartier Saint-Paul',
    severity: 'urgente',
    createdAt: new Date().toISOString(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AlertCard] }).compileComponents();
    fixture = TestBed.createComponent(AlertCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('alert', mockAlert);
    fixture.detectChanges();
  });

  it('affiche le titre et le lieu', () => {
    const text: string = fixture.nativeElement.textContent;
    expect(text).toContain("Coupure d'eau quartier Saint-Paul");
    expect(text).toContain('Quartier Saint-Paul');
  });

  it('affiche le badge de gravité imbriqué', () => {
    expect(fixture.nativeElement.querySelector('app-severity-badge')).toBeTruthy();
  });

  it("affiche « à l'instant » grâce au pipe timeAgo", () => {
    expect(fixture.nativeElement.textContent).toContain("à l'instant");
  });

  it("renvoie l'icône 💧 pour une coupure d'eau", () => {
    expect(component.typeIcon()).toBe('💧');
  });

  it('émet remove au clic sur Supprimer', () => {
    let emitted: Alert | undefined;
    component.remove.subscribe((a) => (emitted = a));

    fixture.nativeElement.querySelector('button').click();

    expect(emitted).toEqual(mockAlert);
  });
});
