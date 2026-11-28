import { Component, OnInit } from '@angular/core';
import { Notification } from './model';
import { NotificationService } from './notification.service';
import { SharedModule } from '../shared/shared.module';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {
  notifications: Notification[] = [];

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.notification$.subscribe((notifications) => {
      this.notifications = notifications;
    });
  }

  removeNotification(notification: Notification): void {
    this.notificationService.removeNotification(notification);
  }
}

