import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, switchMap, throwError, filter, take } from 'rxjs';
import { AuthService } from '../Services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor{

  isUserRefreshing:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  constructor(private authService:AuthService){}
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<any>> {
    if(this.authService.UserLoggedIn())
    {
      request=request.clone({
        headers:request.headers.set('Authorization','Bearer '+this.authService.getAccessToken())
      })
    }
    return next.handle(request).pipe(
      catchError((error:HttpErrorResponse)=>{
        const isError=error instanceof HttpErrorResponse;
        if(isError && error.status==401 && !this.authService.UserLoggedIn())
        {
          if(!this.isUserRefreshing.getValue())
          {
            this.isUserRefreshing.next(true); 
          return this.authService.refreshUser().pipe(
            switchMap((res)=>{
              this.isUserRefreshing.next(false);
              if(res)
              {
                return next.handle(request.clone({
                  headers:request.headers.set('Authorization','Bearer '+this.authService.getAccessToken())
                }))
              }
              else
              {
                return throwError(()=>error);
              }
            }),
            catchError((refreshError)=>{
              this.isUserRefreshing.next(false);
              return throwError(()=>refreshError);
            }
          )
        )
        }
        return this.isUserRefreshing.pipe(
          filter((val)=>val==false),
          take(1),
          switchMap(()=>{
            return next.handle(request.clone({
              headers:request.headers.set('Authorization','Bearer '+this.authService.getAccessToken())
            }))
          })
        )
      }
      return throwError(()=>error);
  })
) as Observable<HttpEvent<any>>;
  }
  }


  
  
