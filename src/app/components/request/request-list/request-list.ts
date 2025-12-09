import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router'; // <-- tambahkan Router di sini
import { FormsModule } from '@angular/forms';
import { RequestService } from '../../../services/request.service';
import { RequestModel } from '../../../models/request.model';

@Component({
  selector: 'app-request-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './request-list.html',
  styleUrls: ['./request-list.css']
})
export class RequestList implements OnInit {
  private readonly requestService = inject(RequestService);
  private readonly router = inject(Router); // <-- injeksi Router

  allRequests: RequestModel[] = [];
  filteredRequests: RequestModel[] = [];
  pagedRequests: RequestModel[] = [];

  sortOption: string = 'date_desc';
  selectedStatus: string = 'all';
  searchQuery: string = '';

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 1;
  pages: number[] = [];

  ngOnInit(): void {
    this.requestService.getAll().subscribe({
      next: (data) => {
        this.allRequests = data;
        this.applyFilters();
      },
      error: (err) => {
        console.log('Gagal mengambil data request:', err);
      },
    });
  }

  applyFilters(): void {
    let result = this.selectedStatus === 'all'
      ? [...this.allRequests]
      : this.allRequests.filter((r) => r.status === this.selectedStatus);

    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.requestNo?.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q)
      );
    }

    switch (this.sortOption) {
      case 'date_desc':
        result.sort(
          (a, b) =>
            new Date(b.createdate).getTime() - new Date(a.createdate).getTime()
        );
        break;
      case 'date_asc':
        result.sort(
          (a, b) =>
            new Date(a.createdate).getTime() - new Date(b.createdate).getTime()
        );
        break;
      case 'status':
        result.sort((a, b) => a.status.localeCompare(b.status));
        break;
      case 'requestNo':
        result.sort((a, b) => a.requestNo.localeCompare(b.requestNo));
        break;
    }

    this.filteredRequests = result;
    this.totalPages = Math.ceil(result.length / this.itemsPerPage);
    this.pages = Array.from({ length: this.totalPages }, (_, i) => i + 1);
    this.currentPage = 1;
    this.updatePagedRequests();
  }

  updatePagedRequests(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.pagedRequests = this.filteredRequests.slice(start, end);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePagedRequests();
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

  getCaptureFileName(capture: string): string {
    if (!capture) return '-';
    const parts = capture.split('_');
    return parts.length > 1 ? parts[1] : capture;
  }

  deleteRequest(id: number): void {
    if (confirm('Yakin ingin menghapus request ini?')) {
      this.requestService.deleteRequest(id).subscribe({
        next: () => {
          this.allRequests = this.allRequests.filter(r => r.id !== id);
          this.applyFilters();
          alert('Request berhasil dihapus.');
        },
        error: (err) => {
          console.error('Gagal menghapus request:', err);
          alert('Terjadi kesalahan saat menghapus request.');
        },
      });
    }
  }

  goToDetail(id: number): void {
    this.router.navigate(['/dashboard/request', id]);
  }
}