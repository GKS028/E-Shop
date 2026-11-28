import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { CarouselModule } from 'ngx-owl-carousel-o';
import {MatCardModule} from '@angular/material/card';
import { Observable } from 'rxjs/internal/Observable';
import { CategoryResDto } from '../Models/catalog';
import { AppState } from '../redux/store';
import { selectCategories } from '../redux/catalog/catalog.selector';
import { Store } from '@ngrx/store';
import { BASE_IMAGE_API } from '../core/tokens/baseUrl.token';
@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css'],
  standalone: true,
  imports: [CommonModule, CarouselModule,MatCardModule]
})
export class HomePageComponent implements OnInit, OnDestroy {

 categories$:Observable<CategoryResDto[]>;
  constructor(private store:Store<AppState>,@Inject(BASE_IMAGE_API)public serveApi:string){
    this.categories$=this.store.select(selectCategories);
  }

  // CHANGED: map category name -> local asset image instead of building a backend URL
  private categoryImageMap: { [key: string]: string } = {
    'tv & videos': 'assets/lg-smart-tv.jpg',
    'mobile': 'assets/samsung-s24.jpg',
    'computer': 'assets/hp-laptop.jpg',
    'camera': 'assets/canon-camera.jpg'
  };

  // CHANGED: parameter is now the category NAME, not category.image.imageUrl
  getCategoryImageUrl(categoryName?: string | null): string {
    if (!categoryName) {
      return 'assets/Cart.png';
    }

    const key = categoryName.trim().toLowerCase();
    return this.categoryImageMap[key] || 'assets/Cart.png';
  }

  onImageError(event: Event): void {
    const target = event.target as HTMLImageElement;
    if (target) {
      target.src = 'assets/Cart.png';
    }
  }

  banners = [
    'assets/1-img.jpg',
    'assets/4-4.jpg',
    'assets/1-1.jpg',
    'assets/4-img.jpg'
  ];

  currentBanner = 0;
  private autoPlayInterval: any;

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  nextBanner() {
    this.currentBanner = (this.currentBanner + 1) % this.banners.length;
    this.resetAutoPlay();
  }

  previousBanner() {
    this.currentBanner = (this.currentBanner - 1 + this.banners.length) % this.banners.length;
    this.resetAutoPlay();
  }

  goToBanner(index: number) {
    this.currentBanner = index;
    this.resetAutoPlay();
  }

  private startAutoPlay() {
    this.autoPlayInterval = setInterval(() => this.nextBanner(), 3000);
  }

  private stopAutoPlay() {
    clearInterval(this.autoPlayInterval);
  }

  private resetAutoPlay() {
    this.stopAutoPlay();
    this.startAutoPlay();
  }


   customOptions: OwlOptions = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: false
  }
  

}