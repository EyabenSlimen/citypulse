import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AlertForm } from './alert-form';
import { environment } from '../../../../environments/environment';

describe('AlertForm', () => {
  let fixture: ComponentFixture<AlertForm>;
  let component: AlertForm;
  let http: HttpTestingController;

  const validValue = {
    title: 'Route barrée',
    description: 'Un arbre bloque la route',
    type: 'route',
    location: 'Avenue Jaurès',
    severity: 'urgente',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertForm],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([{ path: 'alerts', children: [] }]),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AlertForm);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('est invalide au départ', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('refuse un titre trop court (minlength)', () => {
    component.f.title.setValue('abc');
    expect(component.f.title.errors?.['minlength']).toBeTruthy();
  });

  it('refuse un mot interdit (validateur personnalisé)', () => {
    component.f.title.setValue('Ceci est un spam');
    expect(component.f.title.errors?.['forbiddenWord']).toBeTruthy();
  });

  it('refuse un titre fait seulement d\'espaces', () => {
    component.f.title.setValue('          ');
    expect(component.f.title.errors?.['blank']).toBe(true);
  });

  it('désactive le bouton Envoyer tant que le formulaire est invalide', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(button.disabled).toBe(true);
  });

  it('est valide avec des données correctes', () => {
    component.form.setValue(validValue);
    expect(component.form.valid).toBe(true);
  });

  it('envoie un POST /alerts à la soumission', () => {
    component.form.setValue(validValue);
    component.submit();

    const req = http.expectOne(`${environment.apiUrl}/alerts`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body.severity).toBe('urgente');
    expect(req.request.body.createdAt).toBeTruthy();
    req.flush({ ...req.request.body, id: 99 });
  });
});
