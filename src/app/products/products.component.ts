import { Component, OnInit } from '@angular/core';
import { ProductFilters, ProductResDto } from '../Models/catalog';
import { CatalogService } from '../Services/catalog.service';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit{
products:ProductResDto[]=[];
initialFilters:ProductFilters={
  pageIndex:1,
  pageSize:10,
  sort:'featured'
};

filters$=new BehaviorSubject<ProductFilters>(this.initialFilters);
maxPrice!:number;
minPrice!:number;
pageSize:number=10;
productCount!:number;
constructor(private catalogService:CatalogService){}

ngOnInit(): void {

  this.filters$.subscribe((filter)=>{
    this.catalogService.getProducts(filter).subscribe((res)=>{
      if(res.data?.data)
      {
      this.products=res.data?.data
      }
      if(res.data?.maxPrice)
      {
        this.maxPrice=res.data?.maxPrice;
      }
      if(res.data?.minPrice)
      {
        this.minPrice=res.data?.minPrice;
      }
       if(res.data?.count)
      {
        this.productCount=res.data?.count;
      }

    })
  })
}

  PageIndex = 1;
  currentPageIndex = 0; // zero based, used by the pagination component

  display(pageIndex: number) {
    // the pagination component is zero based but the API page index starts at 1
    this.currentPageIndex = pageIndex;
    this.initialFilters={
      ...this.initialFilters,
      pageIndex:pageIndex + 1
    }
    this.filters$.next(this.initialFilters);
  }

  
  filtersChanged(filters:any)
  {
    this.currentPageIndex = 0;
    this.initialFilters={
      ...this.initialFilters,
      pageIndex:1,
      categoryIds:filters.categoryIds,
      brandIds:filters.brandIds,
      ratings:filters.ratings,
      maxPrice:filters.maxPrice,
      minPrice:filters.minPrice,
      inStock:filters.inStock
    }
    this.filters$.next(this.initialFilters);
  }


  
  sortFiltersChanged(filters:any)
  {
    this.pageSize=filters.itemsToShow;
    this.currentPageIndex = 0;
    this.initialFilters={
      ...this.initialFilters,
      pageIndex:1,
      pageSize:filters.itemsToShow,
      sort:filters.sortBy
  }
  this.filters$.next(this.initialFilters);
}
}