import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { BASE_API } from '../core/tokens/baseUrl.token';
import { NotificationService } from '../notification/notification.service';

@Injectable()
export class ApiInterceptor implements HttpInterceptor {
  constructor(@Inject(BASE_API) private apiUrl: string,private toastify: NotificationService) {}

 intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    if (!request.url.startsWith('http')) {
      const apiReq = request.clone({
        url: `${this.apiUrl}/${request.url}`
      });

      return next.handle(apiReq).pipe(catchError((error: HttpErrorResponse) => {
        let errorMsg = '';
        if (error.error instanceof ErrorEvent) {
          console.log('This is client side error');
          errorMsg = `Error: ${error.error.message}`;
        } else {
          console.log('This is server side error');
          errorMsg = `Error Code: ${error.status},  Message: ${error.error?.message || error.message}`;
        }
        this.toastify.Error(errorMsg);
        return throwError(() => errorMsg);
      }));
    }

    return next.handle(request);
  }
}
