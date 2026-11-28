import { CartEffects } from "./cart/cart.effects";
import { cartReducer, CartState } from "./cart/cart.reducer";
import { CatalogEffects } from "./catalog/catalog.effects";
import { catalogReducer, CatalogState } from "./catalog/catalog.reducer";
import { WishlistEffects } from "./wishlist/wishlist.effect";
import { wishlistReducer, WishListState } from "./wishlist/wishlist.reducer";


export interface AppState{
    catalog:CatalogState,
    wishlist:WishListState,
    cart:CartState
}
export const store={
    catalogStore:catalogReducer,
    wishListStore:wishlistReducer,
    cartStore:cartReducer
}

export const appEffects=[CatalogEffects,WishlistEffects,CartEffects]


