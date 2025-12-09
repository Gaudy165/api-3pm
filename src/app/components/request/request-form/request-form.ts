import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  FormArray,
  Validators,
} from '@angular/forms';
import { RouterModule } from '@angular/router';
import { RequestService } from '../../../services/request.service';
import { EquipmentService } from '../../../services/equipment.service';
import { ServiceService } from '../../../services/service.service';
import { EquipmentModel } from '../../../models/equipment.model';
import { ServiceModel } from '../../../models/service.model';

@Component({
  selector: 'app-request-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './request-form.html',
  styleUrls: ['./request-form.css']
})
export class RequestForm {
  private readonly fb = inject(FormBuilder);
  private readonly requestService = inject(RequestService);
  private readonly equipmentService = inject(EquipmentService);
  private readonly serviceService = inject(ServiceService);

  form: FormGroup = this.fb.group({
    equipmentId: [null, Validators.required],
    modelName: ['', Validators.required],
    latitude: [0, Validators.required],
    longitude: [0, Validators.required],
    description: ['', Validators.required],
    status: ['1', Validators.required],
    details: this.fb.array([]),
  });

  equipmentList: EquipmentModel[] = [];
  serviceList: ServiceModel[] = [];
  selectedService: number[] = [];
  selectedFile: File | null = null;
  imagePreview: string | null = null;

  ngOnInit(): void {
    this.equipmentService.getAll().subscribe({
      next: (data) => (this.equipmentList = data),
      error: (err) => console.error('Gagal mengambil equipment', err),
    });

    this.serviceService.getAll().subscribe({
      next: (data) => (this.serviceList = data),
      error: (err) => console.error('Gagal mengambil service', err),
    });
  }

  get details(): FormArray {
    return this.form.get('details') as FormArray;
  }

  get selectedFileSize(): string {
    return this.selectedFile ? (this.selectedFile.size / 1024).toFixed(2) + ' KB' : '';
  }

  addDetail() {
    this.details.push(
      this.fb.group({ ServiceId: [null, Validators.required] })
    );
  }

  removeDetail(index: number) {
    this.details.removeAt(index);
  }

  removeImage() {
    this.selectedFile = null;
    this.imagePreview = null;

    const fileInput = document.getElementById('fileUpload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  onServiceChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const id = Number(checkbox.value);

    if (checkbox.checked) {
      this.selectedService.push(id);
    } else {
      this.selectedService = this.selectedService.filter((s) => s !== id);
    }

    this.details.clear();
    for (const serviceId of this.selectedService) {
      this.details.push(
        this.fb.group({ ServiceId: [serviceId, Validators.required] })
      );
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];

      if (!allowedTypes.includes(file.type)) {
        alert('Format file tidak didukung. Gunakan JPG, PNG, atau WEBP.');
        this.selectedFile = null;
        this.imagePreview = null;
        return;
      }

      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    if (this.form.invalid || !this.selectedFile) {
      alert('Lengkapi form dan upload file terlebih dahulu!');
      return;
    }

    if (this.details.length === 0) {
      alert('Pilih setidaknya satu service!');
      return;
    }

    const formData = new FormData();
    const formValue = this.form.value;

    const param = {
      modelName: formValue.modelName,
      equipmentId: formValue.equipmentId,
      latitude: formValue.latitude,
      longitude: formValue.longitude,
      description: formValue.description,
      status: formValue.status,
      details: formValue.details.map((d: any) => ({
        serviceId: d.ServiceId,
      })),
    };

    formData.append('file', this.selectedFile);
    formData.append('param', JSON.stringify(param));

    this.requestService.create(formData).subscribe({
      next: () => alert('Request berhasil dibuat!'),
      error: (err) => {
        console.error('Gagal submit:', err);
        alert('Gagal menyimpan request.');
      },
    });
  }

  resetForm() {
    this.form.reset({
      equipmentId: null,
      modelName: '',
      latitude: 0,
      longitude: 0,
      description: '',
      status: '1',
      details: [],
    });

    this.details.clear();
    this.selectedService = [];
    this.removeImage();
  }

  useMyLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          this.form.patchValue({
            latitude: lat,
            longitude: lng,
          });
        },
        (error) => {
          alert('Gagal mengambil lokasi. Pastikan GPS diizinkan.');
          console.error('Geolocation error:', error);
        }
      );
    } else {
      alert('Geolocation tidak didukung di browser ini.');
    }
  }
}
