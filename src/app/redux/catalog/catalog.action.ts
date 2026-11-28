import {createAction,props} from "@ngrx/store";
import { BrandResDto, CategoryResDto } from "../../Models/catalog";

export const loadCategories=createAction('[Category] Load Categories');

export const loadCategoriesSuccess=createAction('[Category] Load Categories Sucess',props<{categories:CategoryResDto[]}>()
)

export const loadCategoriesFailure=createAction('[Category] Load Categories Sucess',props<{error:any}>()

)
export const loadBrands=createAction('[Brand] Load Brands');

export const loadBrandSuccess=createAction('[Brand] Load Brands Sucess',props<{brands:BrandResDto[]}>()
)

export const loadBrandsFailure=createAction('[Brand] Load Brands Failure',props<{error:any}>()

)

