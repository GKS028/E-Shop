import { Component, OnInit } from '@angular/core';
import { AppState } from './redux/store';
import { Store } from '@ngrx/store';
import { Observable, tap } from 'rxjs';
import { CategoryResDto } from './Models/catalog';
import { loadBrands, loadCategories } from './redux/catalog/catalog.action';
import { selectBrands, selectCategories } from './redux/catalog/catalog.selector';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
  title = 'client';

  categories$:Observable<CategoryResDto[]>;
  brands$!:Observable<any[]>;
  constructor(private store:Store<AppState>){
    this.categories$=this.store.select(selectCategories);
    this.brands$=this.store.select(selectBrands);
  }

  ngOnInit(): void {
      this.categories$.pipe(
        tap((categories) => {
          if (categories.length === 0) {
            this.store.dispatch(loadCategories());
          }
        })
      )
      .subscribe();

      this.brands$.pipe(
        tap((brands) => {
          if (brands.length === 0) {
            this.store.dispatch(loadBrands());
          }
        })
      )
      .subscribe();
  }
}
