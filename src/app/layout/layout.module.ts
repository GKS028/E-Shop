import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatMenuModule} from '@angular/material/menu';
import { RouterModule } from '@angular/router';
@NgModule({
  declarations: [
   
  ],
  imports: [
    CommonModule,
    MatIconModule,
    RouterModule,
    MatButtonModule,
     HeaderComponent,   // ← move here
    FooterComponent ,
    MatMenuModule
  ]
  ,
  exports:[
    HeaderComponent,
    FooterComponent
  ]
})
export class LayoutModule { }
