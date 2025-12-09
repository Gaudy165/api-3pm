import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoleService } from '../../../services/role.service';
import { RoleModel } from '../../../models/role.model';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './role-list.html',
  styleUrls: ['./role-list.css']
})
export class RoleList implements OnInit {
  roles: RoleModel[] = [];

  constructor(
    private readonly roleService: RoleService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.roleService.getAll().subscribe({
      next: (data) => (this.roles = data),
      error: (err) => {
        console.error('Gagal mengambil data role', err);
      }
    });
  }

  edit(id: number): void {
    this.router.navigate(['/dashboard/roles/edit', id]);
  }

  delete(id: number): void {
    if (confirm('Apakah Anda yakin ingin menghapus role ini?')) {
      this.roleService.delete(id).subscribe({
        next: () => {
          alert('Role berhasil dihapus');
          this.loadRoles();
        },
        error: (err) => {
          console.error('Gagal menghapus role', err);
          alert('Gagal menghapus role');
        }
      });
    }
  }

  addRole(): void {
    this.router.navigate(['/dashboard/roles/add']);
  }
}
