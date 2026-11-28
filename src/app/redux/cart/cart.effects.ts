import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { tap, withLatestFrom } from "rxjs";
import { NotificationService } from "../../notification/notification.service";
import { addToCart, clearCart, removeFromCart, updateCartQuantity } from "./cart.action";
import { CART_STORAGE_KEY } from "./cart.reducer";
import { selectCartItems } from "./cart.selector";

@Injectable()
export class CartEffects {
    constructor(
        private actions$: Actions,
        private store: Store,
        private toastify: NotificationService
    ) { }

    // Keep the cart after a page refresh.
    persistCart$ = createEffect(() =>
        this.actions$.pipe(
            ofType(addToCart, removeFromCart, updateCartQuantity, clearCart),
            withLatestFrom(this.store.select(selectCartItems)),
            tap(([, items]) => {
                try {
                    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
                } catch { }
            })
        ),
        { dispatch: false }
    );

    notifyAdded$ = createEffect(() =>
        this.actions$.pipe(
            ofType(addToCart),
            withLatestFrom(this.store.select(selectCartItems)),
            tap(([action, items]) => {
                const item = items.find(i => i.productId === action.product.id);
                if (item && item.stockQuantity > 0 && item.quantity >= item.stockQuantity) {
                    this.toastify.Warning(`Maximum available quantity (${item.stockQuantity}) is in your cart.`);
                }
                else {
                    this.toastify.Success("Product is added to cart!");
                }
            })
        ),
        { dispatch: false }
    );
}
