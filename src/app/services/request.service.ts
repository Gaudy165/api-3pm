import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { RequestModel } from '../models/request.model';

@Injectable({
  providedIn: 'root',
})
export class RequestService {
  private readonly baseUrl = 'http://192.168.5.200:60776/api/Request';

  constructor(private readonly http: HttpClient) { }

  getAll(): Observable<RequestModel[]> {
    return this.http.get<RequestModel[]>(this.baseUrl);
  }

  getById(id: number): Observable<RequestModel> {
    return this.http.get<RequestModel>(`${this.baseUrl}/${id}`);
  }

  getCaptureImage(filename: string): Observable<Blob> {
    return this.http.get(`${this.baseUrl}/GetFile/${filename}`, {
      responseType: 'blob',
    });
  }

  create(formData: FormData): Observable<string> {
    return this.http.post(this.baseUrl, formData, { responseType: 'text' });
  }

  deleteRequest(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { responseType: 'text' as 'json' });
  }
}
