import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { EventService } from './event.service';
import { environment } from '../../../environments/environment';
import { Event } from '../../models/event.model';

describe('EventService', () => {
  let service: EventService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/events`;

  const mockEvent: Event = {
    id: 1,
    title: 'Concert Jazz',
    description: 'Soirée jazz en plein air',
    category: 'Concert',
    date: '2030-01-01T19:00:00.000Z',
    location: 'Parc Municipal',
    image: 'https://picsum.photos/seed/a/600/400',
    participants: 10,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EventService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getAll fait un GET /events', () => {
    let result: Event[] = [];
    service.getAll().subscribe((data) => (result = data));

    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([mockEvent]);

    expect(result).toEqual([mockEvent]);
  });

  it('getById fait un GET /events/1', () => {
    let result: Event | undefined;
    service.getById(1).subscribe((data) => (result = data));

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockEvent);

    expect(result).toEqual(mockEvent);
  });

  it('create fait un POST /events avec le corps', () => {
    const { id, ...withoutId } = mockEvent;
    service.create(withoutId).subscribe();

    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(withoutId);
    req.flush(mockEvent);
  });

  it('update fait un PUT /events/1', () => {
    service.update(1, mockEvent).subscribe();

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockEvent);
    req.flush(mockEvent);
  });

  it('delete fait un DELETE /events/1', () => {
    service.delete(1).subscribe();

    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
