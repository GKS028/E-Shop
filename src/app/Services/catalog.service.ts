import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ResponseDto } from '../Models/response';
import { BrandResDto, CategoryResDto, ProductFilters, ProductPaginationRes } from '../Models/catalog';

@Injectable({
  providedIn: 'root'
})
export class CatalogService {

  constructor(private http:HttpClient) { }

  getCategories(){
    return this.http.get<ResponseDto<CategoryResDto[]>>('Catalog/category/getall')
  }
  getBrands()
  {
    return this.http.get<ResponseDto<BrandResDto[]>>('Catalog/brand/getall')
  }

  getProducts(filter:ProductFilters)
  {
    return this.http.post<ResponseDto<ProductPaginationRes>>('Catalog/product/getall',filter)
  }
}
