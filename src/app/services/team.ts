import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Team, TeamRequest, TeamResponse } from '../models/team.model';

@Injectable({
  providedIn: 'root',
})
export class TeamService {
  private apiUrl = `${environment.apiUrl}/teams`;

  constructor(private http: HttpClient) {}

  getAllTeams(): Observable<Team[]> {
    return this.http.get<Team[]>(this.apiUrl);
  }

  getTeamById(id: number): Observable<TeamResponse> {
    return this.http.get<TeamResponse>(`${this.apiUrl}/${id}`);
  }

  createTeam(request: TeamRequest): Observable<Team> {
    return this.http.post<Team>(this.apiUrl, request);
  }

  joinTeam(teamId: number): Observable<string> {
    return this.http.post(`${this.apiUrl}/${teamId}/join`, {}, { responseType: 'text' });
  }

  leaveTeam(): Observable<string> {
    return this.http.delete(`${this.apiUrl}/leave`, { responseType: 'text' });
  }
}
