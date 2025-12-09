import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../services/user.service';
import { RoleService } from '../../../services/role.service';
import { UserModel } from '../../../models/user.model';
import { RoleModel } from '../../../models/role.model';

@Component({
  standalone: true,
  selector: 'app-user-list',
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.css'],
  imports: [CommonModule],
})
export class UserList implements OnInit {
  userList: UserModel[] = [];
  roleList: RoleModel[] = [];
  isLoading = false;

  constructor(
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.isLoading = true;

    // Ambil role dulu, lalu ambil user
    this.roleService.getAll().subscribe({
      next: (roles) => {
        this.roleList = roles;

        this.userService.getAll().subscribe({
          next: (users) => {
            this.userList = users.map((user) => {
              const role = this.roleList.find((r) => r.id === user.roleId);
              return {
                ...user,
                roleName: role?.roleName || 'Tidak diketahui',
              };
            });
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Gagal memuat data user:', err);
            this.isLoading = false;
          },
        });
      },
      error: (err) => {
        console.error('Gagal memuat data role:', err);
        this.isLoading = false;
      },
    });
  }

  editUser(id: number): void {
    const selectedUser = this.userList.find((user) => user.id === id);
    if (!selectedUser) return;

    this.router.navigate(['/dashboard/user/edit'], {
      state: { user: selectedUser },
    });
  }

  deleteUser(id: number): void {
    if (confirm('Yakin ingin menghapus user ini?')) {
      this.userService.delete(id).subscribe({
        next: () => this.loadData(),
        error: (err) => console.error('Gagal menghapus user:', err),
      });
    }
  }
}
