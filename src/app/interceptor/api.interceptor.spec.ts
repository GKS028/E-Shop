import { TestBed } from '@angular/core/testing';
import { HttpHandler, HttpRequest } from '@angular/common/http';
import { of } from 'rxjs';
import { ApiInterceptor } from './api.interceptor';
import { BASE_API } from '../core/tokens/baseUrl.token';

describe('ApiInterceptor', () => {
  let interceptor: ApiInterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ApiInterceptor,
        { provide: BASE_API, useValue: 'https://localhost:7216/api' }
      ]
    });
    interceptor = TestBed.inject(ApiInterceptor);
  });

  it('should prepend the base API URL to relative requests', () => {
    const req = new HttpRequest('GET', 'Catalog/category/getall');
    const next: HttpHandler = {
      handle: jasmine.createSpy('handle').and.returnValue(of({} as any))
    };

    interceptor.intercept(req, next).subscribe();

    const interceptedReq = (next.handle as jasmine.Spy).calls.mostRecent().args[0] as HttpRequest<unknown>;
    expect(interceptedReq.url).toBe('https://localhost:7216/api/Catalog/category/getall');
  });
});
