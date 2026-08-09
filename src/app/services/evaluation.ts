import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { EvaluationRequest, LeaderboardEntry } from '../models/evaluation.model';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root',
})
export class EvaluationService {
  private juryUrl = `${environment.apiUrl}/jury`;
  private leaderboardUrl = `${environment.apiUrl}/leaderboard`;

  constructor(private http: HttpClient) {}

  getProjectsToEvaluate(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.juryUrl}/projects`);
  }

  evaluateProject(request: EvaluationRequest): Observable<any> {
    return this.http.post(`${this.juryUrl}/evaluations`, request);
  }

  getLeaderboard(): Observable<LeaderboardEntry[]> {
    return this.http.get<LeaderboardEntry[]>(this.leaderboardUrl);
  }
}
