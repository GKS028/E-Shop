import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, Observable,catchError,map,tap,of} from "rxjs";
import {LoginReq,LoginResData,RegisterUserData} from '../Models/Auth';
import {JwtHelperService} from '@auth0/angular-jwt';
import {ResponseDto} from '../Models/response';
import {UserDto} from '../Models/user';
import { Router } from "@angular/router";

@Injectable({
  providedIn: 'root'
})

export class AuthService {

 private isUserLoggedIn:BehaviorSubject<boolean> = new BehaviorSubject(false);
  private userDetail=new BehaviorSubject<UserDto|null|undefined>(undefined);

  constructor(private http:HttpClient,
    private jwtHelper:JwtHelperService,
  private router:Router){}

  isUserLogInObservable()
  {
    //return this.isUserLoggedIn.value && !this.jwtHelper.isTokenExpired(this.getAccessToken());
    return this.isUserLoggedIn.asObservable();
  }

  UserLoggedIn(): boolean
  {
      return this.isUserLoggedIn.value && !this.jwtHelper.isTokenExpired(this.getAccessToken());
   // return this.isUserLoggedIn.value;
  }

  // true while a user session exists (even if the short lived access token has expired and
  // still has to be refreshed by the AuthInterceptor).
  isSessionActive(): boolean
  {
    return this.isUserLoggedIn.value;
  }

  getLoggedInUserDetail()
  {
    return this.userDetail.value;
  }

  Login(crediential:LoginReq)
  {
    return this.http.post<ResponseDto<LoginResData>>('auth/login',crediential).pipe(
      map((res)=>{
        if(res.isSuccessed ==true)
        {
          const accessToken = res.data?.accessToken;
          const refreshToken = res.data?.refreshToken;
          if (accessToken !== undefined) {
            localStorage.setItem('accessToken', accessToken);
          }
          if (refreshToken !== undefined) {
            localStorage.setItem('refreshToken', refreshToken);
          }
          this.userDetail.next(res.data?.userData)
          this.isUserLoggedIn.next(true);
        }
        return res;

        
      })
    )
  }

  RegisterUser(userData:RegisterUserData)
  {
    return this.http.post<ResponseDto<null>>('auth/register',userData);
  }


  LogOut()
  {
    return this.http.get<ResponseDto<null>>('auth/revoke').pipe(
      map((res)=>{
        if(res.isSuccessed )
        {
          localStorage.setItem('accessToken', '');
          localStorage.setItem('refreshToken', '');
          this.userDetail.next(undefined);
          this.isUserLoggedIn.next(false);
        }
        return res;
      })
    );
  }

  refreshUser()
  {
    var accessToken=localStorage.getItem('accessToken');
    var refreshToken=localStorage.getItem('refreshToken');

    // Nothing to refresh (never logged in / logged out) - do not call the API and do not show an error.
    if(!refreshToken)
    {
      return of(false);
    }

    return this.http.post<ResponseDto<LoginResData>>('auth/refresh',{accessToken,refreshToken}).pipe(
      map((res)=>{
        if(res.isSuccessed ==true)
        {
          res.data?.accessToken!==undefined && localStorage.setItem('accessToken',res.data?.accessToken);
          res.data?.refreshToken!==undefined && localStorage.setItem('refreshToken',res.data?.refreshToken);
          this.userDetail.next(res.data?.userData)
          this.isUserLoggedIn.next(true);
        }
        else{
            localStorage.setItem('accessToken', '');
            localStorage.setItem('refreshToken', '');
            this.userDetail.next(undefined);
            this.isUserLoggedIn.next(false);
            this.router.navigateByUrl('/');
        }
        return true;
      }),
      catchError(()=>{
        localStorage.setItem('accessToken', '');
        localStorage.setItem('refreshToken', '');
        
        this.isUserLoggedIn.next(false);
        this.userDetail.next(undefined);
        return of(false);
      })
    )
  }
  getAccessToken()
  {
    return localStorage.getItem('accessToken')
  }
  getRefreshToken()
  {
    return localStorage.getItem('refreshToken')
  }

}