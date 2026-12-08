import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { EventForm } from './event-form';
import { environment } from '../../../../environments/environment';

describe('EventForm', () => {
  let fixture: ComponentFixture<EventForm>;
  let component: EventForm;
  let http: HttpTestingController;

  const validValue = {
    title: 'Concert de printemps',
    description: 'Un grand concert en plein air',
    category: 'Concert',
    date: '2999-05-20T18:00',
    location: 'Parc Municipal',
    image: '',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventForm],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'events', children: [] }]),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(EventForm);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('est invalide au départ', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('refuse une date passée', () => {
    component.form.setValue({ ...validValue, date: '2000-01-01T10:00' });
    expect(component.f.date.errors?.['pastDate']).toBe(true);
  });

  it('refuse une URL d\'image invalide', () => {
    component.form.setValue({ ...validValue, image: 'abc' });
    expect(component.f.image.errors?.['pattern']).toBeTruthy();
  });

  it('est valide avec des données correctes (image vide acceptée)', () => {
    component.form.setValue(validValue);
    expect(component.form.valid).toBe(true);
  });

  it('envoie un POST avec 0 participant à la soumission', () => {
    component.form.setValue(validValue);
    component.submit();

    const req = http.expectOne(`${environment.apiUrl}/events`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body.participants).toBe(0);
    req.flush({ ...req.request.body, id: 99 });
  });

  it("n'envoie rien si le formulaire est invalide", () => {
    component.submit();
    http.expectNone(`${environment.apiUrl}/events`);
  });
});
