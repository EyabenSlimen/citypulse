import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { EventList } from './event-list';
import { environment } from '../../../../environments/environment';
import { Event } from '../../../models/event.model';

describe('EventList', () => {
  let fixture: ComponentFixture<EventList>;
  let component: EventList;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/events`;

  const events: Event[] = [
    { id: 1, title: 'Concert Jazz', description: 'Soirée jazz', category: 'Concert', date: '2030-01-01T19:00:00.000Z', location: 'Parc Municipal', image: 'a.jpg', participants: 10 },
    { id: 2, title: 'Marché de Noël', description: 'Chalets', category: 'Marché', date: '2030-01-02T10:00:00.000Z', location: 'Place du Marché', image: 'b.jpg', participants: 20 },
    { id: 3, title: 'Marché des producteurs', description: 'Fromages', category: 'Marché', date: '2030-01-03T08:00:00.000Z', location: 'Place du Marché', image: 'c.jpg', participants: 5 },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventList],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();
    fixture = TestBed.createComponent(EventList);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
    http.expectOne(url).flush(events);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('charge les événements depuis le service', () => {
    expect(component.events().length).toBe(3);
    expect(component.loading()).toBe(false);
  });

  it('affiche une EventCard par événement (composants imbriqués)', () => {
    expect(fixture.nativeElement.querySelectorAll('app-event-card').length).toBe(3);
  });

  it('déduit les catégories sans doublon', () => {
    expect(component.categories()).toEqual(['Concert', 'Marché']);
  });

  it('filtre par texte', () => {
    component.searchTerm.set('jazz');
    expect(component.filteredEvents().length).toBe(1);
  });

  it('filtre par catégorie', () => {
    component.selectedCategory.set('Marché');
    expect(component.filteredEvents().length).toBe(2);
  });

  it('Je participe envoie un PUT avec participants + 1', () => {
    component.onParticipate(events[0]);

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body.participants).toBe(11);
    req.flush({ ...events[0], participants: 11 });

    expect(component.events()[0].participants).toBe(11);
  });
});
