import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { EquipmentService } from '../../../services/equipment.service';
import { EquipmentModel } from '../../../models/equipment.model';

@Component({
  standalone: true,
  selector: 'app-equipment-form',
  templateUrl: './equipment-form.html',
  styleUrls: ['./equipment-form.css'],
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
})
export class EquipmentForm implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  isSaving = false;
  id!: number;

  constructor(
    private readonly fb: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly equipmentService: EquipmentService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.nonNullable.group({
      modelName: ['', Validators.required],
      description: ['', Validators.required],
      equipment: [0, [Validators.required, Validators.min(1)]],
      location: ['', Validators.required],
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.id = +idParam;
      this.loadData(this.id);
    }
  }

  loadData(id: number): void {
    this.equipmentService.getById(id).subscribe({
      next: (data) => {
        this.form.patchValue({
          modelName: data.modelName,
          description: data.description,
          equipment: data.equipment,
          location: data.location,
        });
      },
      error: () => {
        alert('Gagal memuat data!');
        this.router.navigate(['/dashboard/equipment']);
      },
    });
  }

  save(): void {
    if (this.form.invalid) {
      alert('Form tidak valid. Periksa kembali input Anda.');
      return;
    }

    this.isSaving = true;

    const data: EquipmentModel = {
      ...this.form.value,
      id: this.id,
      equipment: Number(this.form.value.equipment),
    };

    const request$ = this.isEditMode
      ? this.equipmentService.update(this.id, data)
      : this.equipmentService.create(data);

    request$.subscribe({
      next: (res) => {
        console.log('✅ Response:', res);
        alert(
          this.isEditMode
            ? 'Data berhasil diubah.'
            : 'Data berhasil ditambahkan.'
        );
        this.router.navigate(['/dashboard/equipment']);
      },
      error: (err) => {
        console.error('❌ Save error:', err);
        if (err.status === 200) {
          alert(
            this.isEditMode
              ? 'Data berhasil diubah.'
              : 'Data berhasil ditambahkan.'
          );
          this.router.navigate(['/dashboard/equipment']);
        } else {
          alert(
            this.isEditMode ? 'Gagal mengubah data.' : 'Gagal menambahkan data.'
          );
        }
      },
      complete: () => {
        this.isSaving = false;
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/dashboard/equipment']);
  }
}
