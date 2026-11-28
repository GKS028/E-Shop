import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { BrandResDto, CategoryResDto } from '../../Models/catalog';
import { Observable, tap } from 'rxjs';
import { selectBrands, selectCategories } from '../../redux/catalog/catalog.selector';
import { Store } from '@ngrx/store';
import { loadBrands, loadCategories } from '../../redux/catalog/catalog.action';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.css']
})
export class FiltersComponent implements OnInit, OnChanges {
  categories$:Observable <CategoryResDto[]>

  brands$:Observable <BrandResDto[]>


  constructor(private store:Store) {
    this.categories$=this.store.select(selectCategories);
        this.brands$=this.store.select(selectBrands);
    
  }
  @Input() minPrice = 0;
  @Input() maxPrice = 0;
  selectedPrice = 0;


  ratings=[
    {value:5,selected:false},
     {value:4,selected:false},
      {value:3,selected:false},
     {value:2,selected:false},
      {value:1,selected:false}
  ];

  @Input() selectedCategoryIds:number[]=[];
  @Input() selectedBrandIds:number[]=[];
  @Input() selectedStockType:boolean=true;
  @Input() selectedRating:number[]=[];

  selectedMinPrice = 0;
  selectedMaxPrice = 0;

  @Output() filterChanged = new EventEmitter<any>();

  ngOnInit(): void {
    this.syncPriceRange();
    this.applyFilters();

    this.categories$.pipe(
      tap(categories => {
        if (categories.length === 0) {
          this.store.dispatch(loadCategories());
        }
      })
    ).subscribe();

    this.brands$.pipe(
      tap(brands => {
        if (brands.length === 0) {
          this.store.dispatch(loadBrands());
        }
      })
    ).subscribe();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['minPrice'] || changes['maxPrice']) {
      this.syncPriceRange();
    }
  }

  private syncPriceRange(): void {
    const safeMin = Number(this.minPrice ?? 0);
    const safeMax = Number(this.maxPrice ?? 0);

    this.selectedMinPrice = safeMin;
    this.selectedMaxPrice = safeMax;

    if (safeMax > 0) {
      this.selectedPrice = Math.min(this.selectedPrice || safeMax, safeMax);
      this.selectedPrice = Math.max(this.selectedPrice, safeMin);
    } else {
      this.selectedPrice = safeMin;
    }
  }

  getFormattedPrice(value: number | undefined): string {
    const safeValue = Number(value ?? 0);
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(safeValue);
  }

  minPriceChange(priceValue: number | string)
  {
    const nextValue = Number(priceValue);
    const safeMin = Number(this.minPrice ?? 0);
    const safeMax = Number(this.maxPrice ?? 0);

    this.selectedPrice = Math.min(Math.max(nextValue, safeMin), safeMax || nextValue);
    this.selectedMinPrice = safeMin;
    this.selectedMaxPrice = this.selectedPrice;
    this.applyFilters();
  }

  maxPriceChange(priceValue: number | string)
  {
    const nextValue = Number(priceValue);
    const safeMin = Number(this.minPrice ?? 0);
    const safeMax = Number(this.maxPrice ?? 0);

    this.selectedPrice = Math.min(Math.max(nextValue, safeMin), safeMax || nextValue);
    this.selectedMinPrice = safeMin;
    this.selectedMaxPrice = this.selectedPrice;
    this.applyFilters();
  }


  toggleRating(ratingValue:number)
  {
    const index=this.selectedRating.indexOf(ratingValue);
    if(index==-1)
    {
      this.selectedRating.push(ratingValue);
    }
    else{
      this.selectedRating.splice(index,1);
    }
    this.applyFilters();
  }

  toggleCategory(categoryId:number)
  {
    const index=this.selectedCategoryIds.indexOf(categoryId);
    if(index==-1)
    {
      this.selectedCategoryIds.push(categoryId);
    }
    else{
      this.selectedCategoryIds.splice(index,1);
    }
    this.applyFilters();
  }

   toggleBrand(brandId:number)
  {
    const index=this.selectedBrandIds.indexOf(brandId);
    if(index==-1)
    {
      this.selectedBrandIds.push(brandId);
    }
    else{
      this.selectedBrandIds.splice(index,1);
    }
    this.applyFilters();
  }

  toggleStock(value:boolean)
  {
    this.selectedStockType=value;
    this.applyFilters();
  }
  applyFilters() {

    const selectedFilters = {
      categoryIds: this.selectedCategoryIds,
      brandIds: this.selectedBrandIds,
      stockType: this.selectedStockType,
      minPrice: this.selectedMinPrice,
      maxPrice: this.selectedMaxPrice,
      ratings: this.selectedRating
    };

    this.filterChanged.emit(selectedFilters);
  }
  


}