import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { of } from 'rxjs';
import { Store } from '@ngrx/store';
import { SharedModule } from '../../shared/shared.module';

import { FiltersComponent } from './filters.component';

describe('FiltersComponent', () => {
  let component: FiltersComponent;
  let fixture: ComponentFixture<FiltersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FiltersComponent],
      imports: [MatButtonToggleModule, MatCheckboxModule, SharedModule],
      providers: [
        {
          provide: Store,
          useValue: {
            select: () => of([]),
            dispatch: () => undefined
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(FiltersComponent);
    component = fixture.componentInstance;
    component.minPrice = 1500;
    component.maxPrice = 50000;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize price bounds from the product range', () => {
    expect(component.selectedMinPrice).toBe(1500);
    expect(component.selectedMaxPrice).toBe(50000);
    expect(component.getFormattedPrice(component.selectedMinPrice)).toContain('₹');
    expect(component.getFormattedPrice(component.selectedMaxPrice)).toContain('₹');
  });
});
