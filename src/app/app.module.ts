import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient, withFetch } from '@angular/common/http';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './layout/header/header.component';
import { BASE_API, BASE_IMAGE_API } from './core/tokens/baseUrl.token';
import { environment } from '../environments/environment.development';
import { ApiInterceptor } from './interceptor/api.interceptor';
import { StoreModule } from '@ngrx/store';
import { appEffects, store } from './redux/store';
import { EffectsModule } from '@ngrx/effects';
import { CatalogEffects } from './redux/catalog/catalog.effects';
import { HomeComponent } from './home/home.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { SharedModule } from './shared/shared.module';
import { AuthService } from './Services/auth.service';
import { appInitializer } from './core/helper/app.initializer';
import { JwtModule } from '@auth0/angular-jwt';
import { AuthInterceptor } from './interceptor/auth.interceptor';
import { AuthModule } from './auth/auth.module';
import { NotificationModule } from './notification/notification.module';
@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    AuthModule,
    BrowserModule,
    RouterModule,
    AppRoutingModule,
    CarouselModule,
    BrowserAnimationsModule,
    HttpClientModule,
    StoreModule.forRoot(store),
    EffectsModule.forRoot(appEffects),
    HeaderComponent,
    HomeComponent,
    SharedModule,
    JwtModule.forRoot({
      config:{
        tokenGetter:()=>localStorage.getItem('accessToken'),
        allowedDomains:["example.com"],
        disallowedRoutes:["http://example.com/examplebadroute/"],
      }
    }),
    NotificationModule
  ],
  providers: [
  {
    provide:BASE_API,
    useValue:environment.baseApi
  },
  {
    provide:BASE_IMAGE_API,
    useValue:environment.imageBaseApi
  },
  {
    provide:APP_INITIALIZER,
    useFactory:appInitializer,
    multi:true,
    deps:[AuthService]
  },
  {
    provide:HTTP_INTERCEPTORS,
    useClass:ApiInterceptor,
    multi:true
  },
  {
    provide:HTTP_INTERCEPTORS,
    useClass:AuthInterceptor,
    multi:true
  },
    provideClientHydration(),
    provideAnimationsAsync(),
    provideHttpClient(withFetch())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
