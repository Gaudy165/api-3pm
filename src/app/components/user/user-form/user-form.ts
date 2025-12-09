import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../../services/user.service';
import { RoleService } from '../../../services/role.service';
import { UserModel } from '../../../models/user.model';
import { RoleModel } from '../../../models/role.model';

@Component({
  standalone: true,
  selector: 'app-user-form',
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css'],
  imports: [CommonModule, ReactiveFormsModule],
})
export class UserForm implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  userId!: number;
  roles: RoleModel[] = [];

  constructor(
    private readonly fb: FormBuilder,
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      emailAddress: ['', [Validators.required, Validators.email]],
      password: [''],
      companyName: [''],
      telp: [''],
      roleId: [null, Validators.required],
      roleName: [''],
    });

    this.roleService.getAll().subscribe((roles) => {
      this.roles = roles;

      // Prefill data hanya setelah roles tersedia
      const routeState = history.state;
      const queryId = this.route.snapshot.queryParamMap.get('id');
      const userId = routeState.user?.id || Number(queryId);

      if (routeState.user) {
        this.isEditMode = true;
        this.userId = routeState.user.id;
        this.form.patchValue({
          ...routeState.user,
          roleId: routeState.user.roleId,
          roleName: routeState.user.roleName,
        });
      } else if (userId) {
        this.isEditMode = true;
        this.userId = userId;
        this.userService.getById(userId).subscribe((user) => {
          this.form.patchValue({
            ...user,
            roleId: user.roleId,
            roleName: user.roleName,
          });
        });
      }
    });

  }

  onRoleChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const selectedRoleId = parseInt(selectElement.value, 10);
    const selectedRole = this.roles.find((r) => r.id === selectedRoleId);

    if (!selectedRole) {
      alert('Role tidak valid atau belum dipilih!');
      this.form.patchValue({ roleName: '' });
      return;
    }

    this.form.patchValue({ roleName: selectedRole.roleName });
  }

  save(): void {
    if (this.form.invalid) return;

    const formValue = this.form.value;

    // 🔑 Fix: konversi roleId ke number
    const selectedRole = this.roles.find(r => r.id === +formValue.roleId);
    if (!selectedRole) {
      alert("Role tidak valid atau belum dipilih!");
      return;
    }

    const user: UserModel = {
      ...formValue,
      roleId: +formValue.roleId, // pastikan number
      roleName: selectedRole.roleName,
    };

    if (!this.isEditMode && !user.password) {
      alert("Password wajib diisi untuk user baru.");
      return;
    }

    const request$ = this.isEditMode
      ? this.userService.update({ ...user, id: this.userId })
      : this.userService.create(user);

    request$.subscribe(() => {
      this.router.navigate(['/dashboard/user']);
    });
  }

  cancel(): void {
    this.router.navigate(['/dashboard/user']);
  }
}
