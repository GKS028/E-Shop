import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { CategoryResDto } from '../../Models/catalog';
import { Store } from '@ngrx/store';
import { AppState } from '../../redux/store';
import { selectCategories } from '../../redux/catalog/catalog.selector';
import { AuthService } from '../../Services/auth.service';
import { selectCartCount } from '../../redux/cart/cart.selector';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: true,
  imports: [RouterModule, MatButtonModule, MatIconModule, MatMenuModule, MatBadgeModule, CommonModule]
})
export class HeaderComponent {


 categories$:Observable<CategoryResDto[]>;
 cartCount$:Observable<number>;
  constructor(private store:Store<AppState>,
     public  auth:AuthService
  ){
    this.categories$=this.store.select(selectCategories);
    this.cartCount$=this.store.select(selectCartCount);
  }

  logout()
  {
    this.auth.LogOut().subscribe();
  }


}
