import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { RegisterModel } from '../../../models/register.model';

@Component({
  standalone: true,
  selector: 'app-register',
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class Register implements OnInit {
  form!: FormGroup;
  isSubmitting = false;
  showPassword = false;
  submitted = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      emailAddress: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      fullName: ['', Validators.required],
      companyName: ['', Validators.required],
      telp: ['', [Validators.required, Validators.pattern(/^\d+$/)]]
    });
  }

  register(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('Form tidak valid. Periksa kembali input Anda.');
      return;
    }

    this.submitted = true;

    const registerData: RegisterModel = {
      id: 0,
      emailAddress: this.form.value.emailAddress,
      password: this.form.value.password,
      fullName: this.form.value.fullName,
      companyName: this.form.value.companyName,
      telp: this.form.value.telp,
      salt: 'string',
      roleId: 0,
      roleName: 'string',
    };

    console.log('Register Data:', registerData);

    this.authService.register(registerData).subscribe({
      next: (res) => {
        console.log('✅ Register success:', res);
        alert(res);
        this.router.navigate(['/auth/login']);
      },
      error: (err) => {
        console.error('❌ Register error:', err);
        alert('Gagal mendaftarkan pengguna.');
      },
      complete: () => {
        this.isSubmitting = false;
      },
    });
  }

  isInvalid(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!(control && control.invalid && (control.touched || this.submitted));
  }

  allowOnlyNumbers(event: KeyboardEvent): void {
    const isNumber = /\d/.test(event.key);
    const allowedControlKeys = [
      'Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab', 'Home', 'End'
    ];

    const isCtrlCmdCombo =
      (event.ctrlKey || event.metaKey) &&
      ['a', 'c', 'v', 'x'].includes(event.key.toLowerCase()); // select all, copy, paste, cut.

    if (!isNumber && !allowedControlKeys.includes(event.key) && !isCtrlCmdCombo) {
      event.preventDefault();
    }
  }

  passwordVisibility(): void {
      this.showPassword = !this.showPassword;
    }
}
