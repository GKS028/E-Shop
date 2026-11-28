import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { HomePageComponent } from './home-page/home-page.component';
import { WishlistComponent } from './wishlist/wishlist.component';
import { authGuard } from './gaurds/auth.guard';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { CartComponent } from './cart/cart.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: HomeComponent,
    children: [
      {
        path: '',
        component: HomePageComponent
      },
      
      // products route is lazy-loaded below; remove direct mapping to HomePageComponent
      {
        path: 'about',
        component: HomePageComponent
      },
      {
        path: 'help',
        component: HomePageComponent
      },
       {
         path:"products",
        loadChildren: () => import('./products/products.module').then(m => m.ProductsModule)
      },
      {
        path:"wishlist",
        component: WishlistComponent,
        canActivate: [authGuard] // Protect the wishlist route with AuthGuard
      },
      {
        path:"cart",
        component: CartComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
