import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EquipmentModel } from '../models/equipment.model';

@Injectable({
  providedIn: 'root',
})
export class EquipmentService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/Equipment';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<EquipmentModel[]> {
    return this.http.get<EquipmentModel[]>(this.baseUrl);
  }

  getById(id: number): Observable<EquipmentModel> {
    return this.http.get<EquipmentModel>(`${this.baseUrl}/${id}`);
  }

  create(data: EquipmentModel): Observable<EquipmentModel> {
    return this.http.post<EquipmentModel>(this.baseUrl, data, {
      responseType: 'text' as 'json',
    });
  }

  update(id: number, data: EquipmentModel): Observable<EquipmentModel> {
    return this.http.put<EquipmentModel>(this.baseUrl, data, {
      responseType: 'text' as 'json',
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      responseType: 'text' as 'json',
    });
  }
}
