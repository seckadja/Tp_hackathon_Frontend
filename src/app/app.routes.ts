import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { Dashboard } from './pages/dashboard/dashboard';
import { Teams } from './pages/teams/teams';
import { Projects } from './pages/projects/projects';
import { Jury } from './pages/jury/jury';
import { Leaderboard } from './pages/leaderboard/leaderboard';
import { Admin } from './pages/admin/admin';
import { authGuard } from './guards/auth-guard';
import { roleGuard } from './guards/role-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'leaderboard', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: 'leaderboard', component: Leaderboard },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  { path: 'teams', component: Teams, canActivate: [authGuard] },
  { path: 'projects', component: Projects, canActivate: [authGuard] },
  { path: 'jury', component: Jury, canActivate: [authGuard, roleGuard(['JURY'])] },
  { path: 'admin', component: Admin, canActivate: [authGuard, roleGuard(['ADMIN'])] },
  { path: '**', redirectTo: 'leaderboard' },
]

