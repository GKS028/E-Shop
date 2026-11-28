import { Component, Inject, Input } from '@angular/core';
import { ProductResDto } from '../../Models/catalog';
import { BASE_IMAGE_API } from '../../core/tokens/baseUrl.token';
import { AppState } from '../../redux/store';
import { Store } from '@ngrx/store';
import { addToWishlist } from '../../redux/wishlist/wishlist.action';
import { addToCart } from '../../redux/cart/cart.action';
import { buildImageUrl } from '../../core/helper/image-url';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css'
})
export class ProductCardComponent {

  constructor(@Inject(BASE_IMAGE_API) public imageUrl:string,private store:Store<AppState>){}
@Input() product!: ProductResDto;

  get imageSrc(): string {
    return buildImageUrl(this.imageUrl, this.product?.thumbnail?.imageUrl);
  }

addToWishList(productId:number)
{
  this.store.dispatch(addToWishlist({productId}));
}

addToCart()
{
  this.store.dispatch(addToCart({product:this.product}));
}

}