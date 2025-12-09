import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RoleModel } from '../models/role.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RoleService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/Role';

  constructor(private readonly http: HttpClient) { }

  getAll(): Observable<RoleModel[]> {
    return this.http.get<RoleModel[]>(this.baseUrl);
  }

  getById(id: number): Observable<RoleModel> {
    return this.http.get<RoleModel>(`${this.baseUrl}/${id}`);
  }

  create(role: RoleModel): Observable<string> {
    return this.http.post(this.baseUrl, role, { responseType: 'text' });
  }

  update(role: RoleModel): Observable<any> {
    return this.http.put(`${this.baseUrl}`, role, { responseType: 'text' });
  }

  delete(id: number): Observable<string> {
    return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' });
  }
}