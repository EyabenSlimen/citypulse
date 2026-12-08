import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AlertService } from './alert.service';
import { environment } from '../../../environments/environment';
import { Alert } from '../../models/alert.model';

describe('AlertService', () => {
  let service: AlertService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/alerts`;

  const mockAlert: Alert = {
    id: 1,
    title: 'Route barrée',
    description: 'Un arbre est tombé sur la chaussée',
    type: 'route',
    location: 'Avenue Jean Jaurès',
    severity: 'urgente',
    createdAt: '2026-11-28T07:45:00.000Z',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AlertService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getAll fait un GET /alerts', () => {
    let result: Alert[] = [];
    service.getAll().subscribe((data) => (result = data));

    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([mockAlert]);

    expect(result.length).toBe(1);
    expect(result[0].severity).toBe('urgente');
  });

  it('create fait un POST /alerts', () => {
    const { id, ...withoutId } = mockAlert;
    service.create(withoutId).subscribe();

    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(withoutId);
    req.flush(mockAlert);
  });

  it('delete fait un DELETE /alerts/1', () => {
    service.delete(1).subscribe();

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
