import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ProductsRoutingModule } from './products-routing.module';
import { ProductsComponent } from './products.component';
import { PaginationComponent } from './pagination/pagination.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FiltersComponent } from './filters/filters.component';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SharedModule } from '../shared/shared.module';
import { ShortHeaderComponent } from './sort-header/sort-header.component';
import { MatSelectModule } from '@angular/material/select';
import { ProductCardComponent } from './product-card/product-card.component';
import { MatCard, MatCardModule } from '@angular/material/card';
@NgModule({
  declarations: [
    ProductsComponent,
    PaginationComponent,
    FiltersComponent,
    ShortHeaderComponent,
    ProductCardComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ProductsRoutingModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatButtonToggleModule,
    MatSliderModule,
    MatFormFieldModule,
    SharedModule,
    MatCardModule,
    MatSelectModule
  ]
})
export class ProductsModule { }
