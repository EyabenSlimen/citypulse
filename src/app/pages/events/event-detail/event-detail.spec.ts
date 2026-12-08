import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { EventDetail } from './event-detail';
import { environment } from '../../../../environments/environment';

describe('EventDetail', () => {
  let fixture: ComponentFixture<EventDetail>;
  let component: EventDetail;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/events/2`;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetail],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ id: '2' }) } } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(EventDetail);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it("charge l'événement dont l'id est dans l'URL", () => {
    http.expectOne(url).flush({
      id: 2, title: 'Concert Jazz', description: 'Soirée', category: 'Concert',
      date: '2030-01-01T19:00:00.000Z', location: 'Parc', image: 'a.jpg', participants: 1,
    });
    fixture.detectChanges();

    expect(component.event()?.title).toBe('Concert Jazz');
    expect(fixture.nativeElement.textContent).toContain('Concert Jazz');
  });

  it("affiche une erreur si l'événement est introuvable", () => {
    http.expectOne(url).flush('Not found', { status: 404, statusText: 'Not Found' });
    fixture.detectChanges();

    expect(component.error()).toBe('Événement introuvable.');
  });
});
