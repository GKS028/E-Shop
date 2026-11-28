import { Component, Inject } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CartItem } from '../Models/cart';
import { BASE_IMAGE_API } from '../core/tokens/baseUrl.token';
import { buildImageUrl } from '../core/helper/image-url';
import { AppState } from '../redux/store';
import { clearCart, removeFromCart, updateCartQuantity } from '../redux/cart/cart.action';
import { selectCartItems, selectCartTotal } from '../redux/cart/cart.selector';
import { SharedModule } from '../shared/shared.module';

@Component({
  standalone: true,
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
  imports: [SharedModule]
})
export class CartComponent {

  cartItems$: Observable<CartItem[]>;
  cartTotal$: Observable<number>;

  constructor(
    private store: Store<AppState>,
    @Inject(BASE_IMAGE_API) public imageUrl: string
  ) {
    this.cartItems$ = this.store.select(selectCartItems);
    this.cartTotal$ = this.store.select(selectCartTotal);
  }

  getImage(item: CartItem): string {
    return buildImageUrl(this.imageUrl, item.imageUrl);
  }

  canIncrease(item: CartItem): boolean {
    return item.stockQuantity <= 0 || item.quantity < item.stockQuantity;
  }

  increase(item: CartItem): void {
    this.store.dispatch(updateCartQuantity({ productId: item.productId, quantity: item.quantity + 1 }));
  }

  decrease(item: CartItem): void {
    this.store.dispatch(updateCartQuantity({ productId: item.productId, quantity: item.quantity - 1 }));
  }

  removeItem(productId: number): void {
    this.store.dispatch(removeFromCart({ productId }));
  }

  clear(): void {
    this.store.dispatch(clearCart());
  }
}
