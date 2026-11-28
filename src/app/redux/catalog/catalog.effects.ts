import { Injectable } from "@angular/core";
import { loadBrands, loadBrandsFailure, loadBrandSuccess, loadCategories, loadCategoriesFailure, loadCategoriesSuccess } from "./catalog.action";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { mergeMap, map, catchError } from "rxjs/operators";
import { CatalogService } from "../../Services/catalog.service";
import { of } from "rxjs";

@Injectable()
export class CatalogEffects {
  constructor(private action$: Actions, private catalogService: CatalogService) {}

  loadCategories$ = createEffect(() =>
    this.action$.pipe(
      ofType(loadCategories),
      mergeMap(() =>
        this.catalogService.getCategories().pipe(
          map((res) =>
            res.isSuccessed === true
              ? loadCategoriesSuccess({ categories: res.data ?? [] })
              : loadCategoriesFailure({ error: res.message })
          ),
          catchError((error) => of(loadCategoriesFailure({ error })))
        )
      )
    )
  );

loadBrands$ = createEffect(() =>
  this.action$.pipe(
    ofType(loadBrands),
    mergeMap(() =>
      this.catalogService.getBrands().pipe(
        map((res) =>
          res.isSuccessed
            ? loadBrandSuccess({ brands: res.data ? res.data : [] })
            : loadBrandsFailure({ error: res.message })
        ),
        catchError((error) => of(loadBrandsFailure({ error })))
      )
    )
  )
);




}

