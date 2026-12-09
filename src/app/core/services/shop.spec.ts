import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ShopService } from './shop';
import { Shop } from '../../models/shop';
import { environment } from '../../../environments/environment';

describe('ShopService', () => {
  let service: ShopService;
  let http: HttpTestingController;
  const url = `${environment.apiUrl}/shops`;
  const shop = { id: 1, name: 'Boulangerie' } as Shop;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ShopService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('getAll fait un GET /shops', () => {
    service.getAll().subscribe((r) => expect(r).toEqual([shop]));
    const req = http.expectOne(url);
    expect(req.request.method).toBe('GET');
    req.flush([shop]);
  });

  it('getById fait un GET /shops/1', () => {
    service.getById(1).subscribe((r) => expect(r).toEqual(shop));
    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(shop);
  });

  it('create fait un POST', () => {
    const { id, ...body } = shop;
    service.create(body).subscribe();
    const req = http.expectOne(url);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(body);
    req.flush(shop);
  });

  it('update fait un PUT /shops/1', () => {
    service.update(shop).subscribe();
    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('PUT');
    req.flush(shop);
  });

  it('delete fait un DELETE /shops/1', () => {
    service.delete(1).subscribe();
    const req = http.expectOne(`${url}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});