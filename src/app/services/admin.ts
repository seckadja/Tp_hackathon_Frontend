import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminUser } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  getAllUsers(): Observable<AdminUser[]> {
    return this.http.get<AdminUser[]>(`${this.apiUrl}/users`);
  }

  deleteUser(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/users/${id}`, { responseType: 'text' });
  }

  deleteTeam(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/teams/${id}`, { responseType: 'text' });
  }

  deleteProject(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/projects/${id}`, { responseType: 'text' });
  }
}
