import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuModel } from '../models/menu.model';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/Menu';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<MenuModel[]> {
    return this.http.get<MenuModel[]>(this.baseUrl);
  }
}