import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Notification } from './model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new BehaviorSubject<Notification[]>([]);
  public notification$ = this.notificationSubject.asObservable();

  private notifications: Notification[] = [];

  constructor() {}

  private addNotification(notification: Notification): void {
    this.notifications.push(notification);
    this.notificationSubject.next(this.notifications);

    if (notification.duration) {
      setTimeout(() => this.removeNotification(notification), notification.duration);
    }
  }

  removeNotification(notification: Notification): void {
    this.notifications = this.notifications.filter((n) => n !== notification);
    this.notificationSubject.next(this.notifications);
  }

  Success(message: string = 'Success!', duration: number = 3000): void {
    this.addNotification({ message, type: 'success', duration });
  }

  Error(message: string = 'Error!', duration: number = 3000): void {
    this.addNotification({ message, type: 'error', duration });
  }

  Warning(message: string = 'Warning!', duration: number = 3000): void {
    this.addNotification({ message, type: 'warning', duration });
  }

  Info(message: string = 'Info!', duration: number = 3000): void {
    this.addNotification({ message, type: 'info', duration });
  }
}
