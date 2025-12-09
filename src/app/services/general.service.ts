import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NotificationModel } from '../models/notification.model';

@Injectable({
  providedIn: 'root',
})
export class GeneralService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/General';

  constructor(private readonly http: HttpClient) {}

  getNotifications(): Observable<NotificationModel[]> {
    return this.http.get<NotificationModel[]>(`${this.baseUrl}/Pengguna`);
  }
}
