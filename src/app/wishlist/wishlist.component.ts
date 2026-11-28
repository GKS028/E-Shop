import { Component, Inject, OnInit } from '@angular/core';
import { BASE_API, BASE_IMAGE_API } from '../core/tokens/baseUrl.token';
import { WishlistService } from '../Services/wishlist.service';
import { AppState } from '../redux/store';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs/internal/Observable';
import { WishlistItem } from '../Models/wishlist';
import { loadWishList, removeFromWishlist } from '../redux/wishlist/wishlist.action';
import { selectWishlistItems, selectWishlistLoading } from '../redux/wishlist/wishlist.selector';
import { SharedModule } from '../shared/shared.module';
import { ProductResDto } from '../Models/catalog';
import { addToCart as addToCartAction } from '../redux/cart/cart.action';
import { buildImageUrl } from '../core/helper/image-url';


@Component({
  standalone: true,
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
  imports: [SharedModule]
})
export class WishlistComponent implements OnInit {

  wishlistItems$ :Observable<WishlistItem[]>;
  loading$:Observable<boolean>;

  constructor(
    private service:WishlistService,
    @Inject(BASE_IMAGE_API) public imageUrl:string,
    private store:Store<AppState>
  ) { 

    this.wishlistItems$=this.store.select(selectWishlistItems);
    this.loading$=this.store.select(selectWishlistLoading);
  }
ngOnInit(): void {
    this.store.dispatch(loadWishList());
  }

  getImage(item:WishlistItem):string{
    return buildImageUrl(this.imageUrl, item.product.thumbnail?.imageUrl);
  }

  addToCart(product:ProductResDto){
    this.store.dispatch(addToCartAction({product}));
  }

  removeItem(productId:number)
  {
    this.store.dispatch(removeFromWishlist({productId}));
  }

}
