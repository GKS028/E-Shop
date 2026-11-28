import { Injectable } from "@angular/core";
import { WishlistService } from "../../Services/wishlist.service";
import { addToWishlist, loadWishList, loadWishListFailure, loadWishListSuccess, removeFromWishlist } from "./wishlist.action";
import { catchError, map, mergeMap, of, switchMap } from "rxjs";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { AuthService } from "../../Services/auth.service";
import { NotificationService } from "../../notification/notification.service";

@Injectable()
export class WishlistEffects {
    constructor(
        private actions$: Actions,
        private wishlistService: WishlistService,
        private authService: AuthService,
        private toastify:NotificationService
    ){}

    loadWishlist$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadWishList),
            mergeMap(() =>
            {
                if(this.authService.isSessionActive())
                {
                    return this.wishlistService.getWishList().pipe(
                        map((res) => loadWishListSuccess({ wishListItems: res })),
                        catchError(error => of(loadWishListFailure({ error })))
                    );
                }
                else
                {
                    return of(loadWishListFailure({ error: "User not logged in" }));
                }
            }
            )
        )
    );

    addProductToWishlist$ = createEffect(() =>
        this.actions$.pipe(
            ofType(addToWishlist),
            mergeMap(({ productId }) =>
            {
                if(this.authService.isSessionActive())
                {
                    return this.wishlistService.addToWishlist(productId).pipe(
                        switchMap((res) => {
                            if(res.isSuccessed)
                            {
                                 this.toastify.Success("Product is added to wishlist!");
                                 return of(loadWishList());
                            }
                            else{
                                this.toastify.Error(res.message);
                                return of(loadWishListFailure({ error: res.message }));
                            }
                           
                        }),
                        // the ApiInterceptor already shows the error toast
                        catchError((error) => of(loadWishListFailure({ error })))
                    );
                }
                else
                {
                    this.toastify.Warning("Please login to add products to your wishlist.");
                    return of(loadWishListFailure({ error: "User not logged in" }));
                }
            }
            )
        )
    );

    removeProductFromWishlist$ = createEffect(() =>
        this.actions$.pipe(
            ofType(removeFromWishlist),
            mergeMap(({ productId }) =>
            {
                if(this.authService.isSessionActive())
                {
                    return this.wishlistService.removeFromWishlist(productId).pipe(
                        switchMap((res) => {
                            if(res.isSuccessed)
                            {
                                 this.toastify.Success("Product is removed from wishlist!");
                                 return of(loadWishList());
                            }
                            else{
                                this.toastify.Error(res.message);
                                return of(loadWishListFailure({ error: res.message }));
                            }
                           
                        }),
                        // the ApiInterceptor already shows the error toast
                        catchError((error) => of(loadWishListFailure({ error })))
                    );
                }
                else
                {
                    this.toastify.Warning("Please login to manage your wishlist.");
                    return of(loadWishListFailure({ error: "User not logged in" }));
                }
            }
            )
        )
    );
}
            