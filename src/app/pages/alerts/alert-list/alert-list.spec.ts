import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AlertList } from './alert-list';
import { environment } from '../../../../environments/environment';
import { Alert } from '../../../models/alert.model';

describe('AlertList', () => {
  let fixture: ComponentFixture<AlertList>;
  let component: AlertList;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/alerts`;

  const alerts: Alert[] = [
    { id: 1, title: 'Route barrée', description: 'Arbre tombé', type: 'route', location: 'Avenue Jaurès', severity: 'urgente', createdAt: '2026-11-28T07:45:00.000Z' },
    { id: 2, title: 'Travaux rue des Lilas', description: 'Trottoir', type: 'travaux', location: 'Rue des Lilas', severity: 'faible', createdAt: '2026-11-27T09:00:00.000Z' },
    { id: 3, title: "Coupure d'eau", description: 'Fuite', type: 'eau', location: 'Saint-Paul', severity: 'urgente', createdAt: '2026-11-28T06:10:00.000Z' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertList],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(AlertList);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne(url).flush(alerts);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('charge et affiche une AlertCard par alerte', () => {
    expect(component.alerts().length).toBe(3);
    expect(fixture.nativeElement.querySelectorAll('app-alert-card').length).toBe(3);
  });

  it('filtre par gravité', () => {
    component.selectedSeverity.set('urgente');
    expect(component.filteredAlerts().length).toBe(2);
  });

  it('filtre par texte', () => {
    component.searchTerm.set('eau');
    expect(component.filteredAlerts().length).toBe(1);
  });

  it('Supprimer envoie un DELETE puis retire la carte', () => {
    component.onRemove(alerts[0]);

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);

    expect(component.alerts().length).toBe(2);
  });
});
