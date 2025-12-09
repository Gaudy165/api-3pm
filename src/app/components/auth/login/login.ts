import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class Login implements OnInit {
  form!: FormGroup;
  submitted = false;
  showPassword = false;
  emailNotFound = false;
  passwordIncorrect = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      emailAddress: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  isInvalid(field: string): boolean {
    const control = this.form.get(field);
    return !!(control && control.invalid && (control.touched || this.submitted));
  }

  login(): void {
    this.submitted = true;
    this.emailNotFound = false;
    this.passwordIncorrect = false;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      alert('Email dan password wajib diisi dengan benar.');
      return;
    }

    this.authService.login(this.form.value).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.accessToken);
        alert('Login berhasil!');
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        const errorMessage = err.error?.message?.toLowerCase() || '';
        console.log('Login error:', errorMessage);

        if (errorMessage.includes('email belum terdaftar')) {
          this.emailNotFound = true;
        } else if (errorMessage.includes('email atau password salah')) {
          this.passwordIncorrect = true;
        } else {
          alert('Login gagal. Periksa kembali username atau password!');
        }
      },
    });
  }

  passwordVisibility(): void {
    this.showPassword = !this.showPassword;
  }
}
