import { createAction, props } from "@ngrx/store";
import { WishlistItem } from "../../Models/wishlist";


export const loadWishList=createAction('[Wishlist] Load Wishlist');
export const loadWishListSuccess=createAction('[Wishlist] Load Wishlist Success',props<{wishListItems:WishlistItem[]}>());
export const loadWishListFailure=createAction('[Wishlist] Load Wishlist Failure',props<{error:any}>());

export const addToWishlist=createAction('[Wishlist] Add To Wishlist',props<{productId:number}>());
export const removeFromWishlist=createAction('[Wishlist] Remove From Wishlist',props<{productId:number}>());

