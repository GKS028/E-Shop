import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { BASE_IMAGE_API } from '../core/tokens/baseUrl.token';
import { WishlistService } from '../Services/wishlist.service';
import { WishlistComponent } from './wishlist.component';

describe('WishlistComponent', () => {
  let component: WishlistComponent;
  let fixture: ComponentFixture<WishlistComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WishlistComponent],
      providers: [
        { provide: WishlistService, useValue: {} },
        { provide: BASE_IMAGE_API, useValue: '' },
        { provide: Store, useValue: { select: () => of([]), dispatch: () => undefined } }
      ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(WishlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
