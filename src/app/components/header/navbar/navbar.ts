import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GeneralService } from '../../../services/general.service';
import { ThemeService } from '../../../services/theme.service';
import { NotificationModel } from '../../../models/notification.model';

@Component({
  standalone: true,
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit {
  notifications: NotificationModel[] = [];

  constructor(
    private readonly router: Router,
    private readonly generalService: GeneralService,
    public themeService: ThemeService
  ) {}

  ngOnInit(): void {
    this.generalService.getNotifications().subscribe({
      next: (data) => (this.notifications = data),
      error: (err) => console.error('Gagal ambil notifikasi:', err),
    });
  }

  get isDark(): boolean {
    return this.themeService.currentTheme;
  }

  toggleDarkMode(): void {
    this.themeService.toggleTheme();
  }

  logout(): void {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
    this.router.navigate(['/auth/login']);
  }
}
