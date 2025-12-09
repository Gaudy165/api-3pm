import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { EquipmentService } from '../../../services/equipment.service';
import { EquipmentModel } from '../../../models/equipment.model';

@Component({
  standalone: true,
  selector: 'app-equipment-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './equipment-list.html',
  styleUrls: ['./equipment-list.css']
})
export class EquipmentList implements OnInit {
  equipmentList: EquipmentModel[] = [];

  constructor(
    private readonly equipmentService: EquipmentService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData(): void {
    this.equipmentService.getAll().subscribe({
      next: (data) => {
        this.equipmentList = data;
      },
      error: (err) => {
        console.error('❌ Fetch error:', err);
        alert('Gagal mengambil data equipment!');
      },
    });
  }

  addItem(): void {
    this.router.navigate(['/dashboard/equipment/add']);
  }

  editItem(id: number): void {
    this.router.navigate(['/dashboard/equipment/edit', id]);
  }

  deleteItem(id: number): void {
    if (confirm('Yakin ingin menghapus item ini?')) {
      this.equipmentService.delete(id).subscribe({
        next: () => {
          alert('Item berhasil dihapus.');
          this.fetchData();
        },
        error: (err) => {
          console.error('❌ Delete error:', err);
          if (err.status === 200 || err.status === 204) {
            alert('Item berhasil dihapus.');
            this.fetchData();
          } else {
            alert('Gagal menghapus item.');
          }
        },
      });
    }
  }
}
