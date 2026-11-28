import { createFeature, createFeatureSelector, createSelector } from "@ngrx/store";
import { CatalogEffects } from "./catalog.effects";
import { CatalogState } from "./catalog.reducer";


export const selectCatalogState=createFeatureSelector<CatalogState>('catalogStore');

export const selectCategories=createSelector(selectCatalogState,(state:CatalogState)=>state.categories)

export const selectBrands=createSelector(selectCatalogState,(state:CatalogState)=>state.brands)

