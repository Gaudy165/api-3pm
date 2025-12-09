import { Component, OnInit } from '@angular/core';
import { GeneralService } from '../../services/general.service';
import { NotificationModel } from '../../models/notification.model';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.html',
  styleUrls: ['./notification.css']

})
export class Notification implements OnInit {
  notifications: NotificationModel[] = []; // ✅ sudah aman untuk .length

  constructor(private readonly generalService: GeneralService) {}

  ngOnInit(): void {
    this.generalService.getNotifications().subscribe({
      next: (data) => (this.notifications = data || []), // fallback ke array kosong
      error: (err) => console.error('Gagal ambil notifikasi:', err),
    });
  }
}
