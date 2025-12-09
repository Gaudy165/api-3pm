import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/User';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(this.baseUrl);
  }

  getById(id: number): Observable<UserModel> {
    return this.http.get<UserModel>(`${this.baseUrl}/${id}`);
  }

  create(user: UserModel): Observable<any> {
    return this.http.post(this.baseUrl, user, {
      responseType: 'text' as 'json',
    });
  }

  update(user: UserModel): Observable<any> {
    return this.http.put(this.baseUrl, user, {
      responseType: 'text' as 'json',
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, {
      responseType: 'text' as 'json',
    });
  }
}
