import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatCardModule } from '@angular/material/card';
import { SharedModule } from '../../shared/shared.module';
import { Store } from '@ngrx/store';
import { ProductResDto } from '../../Models/catalog';
import { BASE_IMAGE_API } from '../../core/tokens/baseUrl.token';
import { ProductCardComponent } from './product-card.component';

describe('ProductCardComponent', () => {
  let component: ProductCardComponent;
  let fixture: ComponentFixture<ProductCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProductCardComponent],
      imports: [MatCardModule, SharedModule],
      providers: [
        { provide: BASE_IMAGE_API, useValue: '' },
        { provide: Store, useValue: { dispatch: () => undefined } }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;
    component.product = {
      id: 1,
      name: 'Test product',
      description: '',
      originalPrice: 100,
      discountPercentage: null,
      discountAmount: null,
      newPrice: 100,
      isOnDiscount: false,
      stockQuantity: 1,
      averageRating: 0,
      totalReviews: 0,
      inStock: true,
      isFeatured: false,
      category: { id: 1, name: 'Test category', image: null },
      brand: { id: 1, name: 'Test brand', image: null },
      thumbnail: null
    } satisfies ProductResDto;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
