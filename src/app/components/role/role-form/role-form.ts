import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MenuService } from '../../../services/menu.service';
import { RoleService } from '../../../services/role.service';
import { MenuModel } from '../../../models/menu.model';
import { RoleModel } from '../../../models/role.model';

@Component({
  selector: 'app-role-form',
  templateUrl: './role-form.html',
  styleUrls: ['./role-form.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule]
})
export class RoleForm implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  roleId?: number;

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly roleService: RoleService,
    private readonly menuService: MenuService
  ) {}

  ngOnInit(): void {
    this.initializeForm();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.roleId = +idParam;
      this.loadRole(this.roleId);
    } else {
      this.loadMenuAccess();
    }
  }

  private initializeForm(): void {
    this.form = this.fb.group({
      roleName: ['', Validators.required],
      roleAccess: this.fb.array([])
    });
  }

  get access(): FormArray {
    return this.form.get('roleAccess') as FormArray;
  }

  // Load semua menu saat tambah baru
  private loadMenuAccess(): void {
    this.menuService.getAll().subscribe({
      next: (menus: MenuModel[]) => {
        menus.forEach(menu => {
          this.access.push(this.fb.group({
            menuId: [menu.id],
            menuName: [menu.menuName],
            canAccess: [false],
            canCrud: [false],
            canDoSpecialAction: [false]
          }));
        });
      },
      error: (err) => {
        console.error('Gagal mengambil menu:', err);
      }
    });
  }

  // Load data role saat mode edit
  private loadRole(id: number): void {
    this.roleService.getById(id).subscribe({
      next: (role: RoleModel) => {
        this.form.patchValue({ roleName: role.roleName });

        this.menuService.getAll().subscribe({
          next: (menus: MenuModel[]) => {
            const menuMap = new Map(menus.map(m => [m.id, m]));

            role.roleAccess.forEach(access => {
              const menu = menuMap.get(access.menuId);
              const akses = access.akses;

              this.access.push(this.fb.group({
                id: [access.id],
                menuId: [access.menuId],
                menuName: [menu?.menuName ?? ''],
                canAccess: [!!(akses & 1)],
                canCrud: [!!(akses & 2)],
                canDoSpecialAction: [!!(akses & 4)]
              }));
            });
          },
          error: (err) => {
            console.error('Gagal mengambil menu:', err);
          }
        });
      },
      error: (err) => {
        console.error('Gagal mengambil data role:', err);
        alert('Gagal mengambil data role');
        this.router.navigate(['/dashboard/roles']);
      }
    });
  }

  private convertAccessToInt(access: any): number {
    let akses = 0;
    if (access.canAccess) akses |= 1;
    if (access.canCrud) akses |= 2;
    if (access.canDoSpecialAction) akses |= 4;
    return akses;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      console.warn('Form tidak valid:', this.form.errors);
      return;
    }

    const formValue = this.form.value;
    const roleData: RoleModel = {
      id: this.roleId ?? 0,
      roleName: formValue.roleName,
      roleAccess: formValue.roleAccess.map((access: any) => ({
        id: access.id ?? 0,
        roleId: this.roleId ?? 0,
        menuId: access.menuId,
        akses: this.convertAccessToInt(access)
      }))
    };

    if (this.isEditMode) {
      this.roleService.update(roleData).subscribe({
        next: () => {
          alert('Role berhasil diperbarui');
          this.router.navigate(['/dashboard/roles']);
        },
        error: (err) => {
          console.error('Gagal update:', err);
          alert('Gagal update role');
        }
      });
    } else {
      this.roleService.create(roleData).subscribe({
        next: () => {
          alert('Role berhasil ditambahkan');
          this.router.navigate(['/dashboard/roles']);
        },
        error: (err) => {
          console.error('Gagal create:', err);
          alert('Gagal tambah role');
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/dashboard/roles']);
  }
}
