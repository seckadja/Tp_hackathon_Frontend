import { Component, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { AdminService } from '../../services/admin';
import { TeamService } from '../../services/team';
import { ProjectService } from '../../services/project';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css',
})
export class Admin {
  message = signal('');

  constructor(
    private adminService: AdminService,
    private teamService: TeamService,
    private projectService: ProjectService,
  ) {}

  usersResource = rxResource({
    stream: () => this.adminService.getAllUsers(),
  });

  teamsResource = rxResource({
    stream: () => this.teamService.getAllTeams(),
  });

  projectsResource = rxResource({
    stream: () => this.projectService.getAllProjects(),
  });

  deleteUser(id: number): void {
    if (!confirm('Supprimer cet utilisateur ?')) return;

    this.adminService.deleteUser(id).subscribe({
      next: (msg) => {
        this.message.set(msg);
        this.usersResource.reload();
      },
      error: (err) => this.message.set(err.error || 'Erreur lors de la suppression'),
    });
  }

  deleteTeam(id: number): void {
    if (!confirm('Supprimer cette équipe ?')) return;

    this.adminService.deleteTeam(id).subscribe({
      next: (msg) => {
        this.message.set(msg);
        this.teamsResource.reload();
      },
      error: (err) => this.message.set(err.error || 'Erreur lors de la suppression'),
    });
  }

  deleteProject(id: number): void {
    if (!confirm('Supprimer ce projet ?')) return;


    this.adminService.deleteProject(id).subscribe({
      next: (msg) => {
        this.message.set(msg);
        this.projectsResource.reload();
      },
      error: (err) => this.message.set(err.error || 'Erreur lors de la suppression'),
    });
  }
}
