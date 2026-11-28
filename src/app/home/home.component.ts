import { Component } from '@angular/core';
import { HeaderComponent } from '../layout/header/header.component';
import { FooterComponent } from '../layout/footer/footer.component';
import { CommonModule } from '@angular/common';
import { HomePageComponent } from '../home-page/home-page.component';
import { RouterOutlet } from '@angular/router';
import { NotificationModule } from '../notification/notification.module';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: true,
   imports: [CommonModule,RouterOutlet, HeaderComponent, FooterComponent, HomePageComponent, NotificationModule]
})
export class HomeComponent {

}
