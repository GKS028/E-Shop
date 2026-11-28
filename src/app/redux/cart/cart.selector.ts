import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CartState } from "./cart.reducer";

export const selectCartState = createFeatureSelector<CartState>('cartStore');

export const selectCartItems = createSelector(
    selectCartState,
    (state: CartState) => state.items
)

export const selectCartCount = createSelector(
    selectCartItems,
    (items) => items.reduce((count, item) => count + item.quantity, 0)
)

export const selectCartTotal = createSelector(
    selectCartItems,
    (items) => items.reduce((total, item) => total + item.price * item.quantity, 0)
)
