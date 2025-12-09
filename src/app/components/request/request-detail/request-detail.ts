import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { RequestService } from '../../../services/request.service';
import { RequestModel } from '../../../models/request.model';

@Component({
  selector: 'app-request-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './request-detail.html',
  styleUrls: ['./request-detail.css']
})
export class RequestDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly requestService = inject(RequestService);
  private readonly router = inject(Router);

  request: RequestModel | null = null;
  captureImageUrl: string | null = null;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!isNaN(id)) {
      this.requestService.getById(id).subscribe({
        next: (data) => {
          this.request = data;

          // Jika ada gambar capture, ambil sebagai blob dan convert jadi dataURL
          if (data.capture) {
            this.requestService.getCaptureImage(data.capture).subscribe({
              next: (blob) => {
                const reader = new FileReader();
                reader.onload = () => {
                  this.captureImageUrl = reader.result as string;
                };
                reader.readAsDataURL(blob);
              },
              error: () => {
                console.warn('Gagal memuat gambar capture');
              }
            });
          }
        },
        error: () => {
          alert('Gagal mengambil detail request');
        },
      });
    } else {
      alert('ID tidak valid');
    }
  }

  getStatusLabel(status: string): string {
    switch (status) {
      case '1':
        return 'Open';
      case '2':
        return 'On Process';
      case '3':
        return 'Close';
      case '4':
        return 'Reject';
      default:
        return 'Unknown';
    }
  }

  cancel(): void {
    this.router.navigate(['/dashboard/request']);
  }
}
