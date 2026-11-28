import { createAction, props } from "@ngrx/store";
import { ProductResDto } from "../../Models/catalog";

export const addToCart = createAction('[Cart] Add To Cart', props<{ product: ProductResDto }>());
export const removeFromCart = createAction('[Cart] Remove From Cart', props<{ productId: number }>());
export const updateCartQuantity = createAction('[Cart] Update Quantity', props<{ productId: number, quantity: number }>());
export const clearCart = createAction('[Cart] Clear Cart');
