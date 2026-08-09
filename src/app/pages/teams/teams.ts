import { Component, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TeamService } from '../../services/team';

@Component({
  selector: 'app-teams',
  imports: [ReactiveFormsModule],
  templateUrl: './teams.html',
  styleUrl: './teams.css',
})
export class Teams {
  createTeamForm: FormGroup;
  message = signal('');
  errorMessage = signal('');
  selectedTeamId = signal<number | null>(null);

  // Signaux pour gérer le détail de l'équipe et le chargement des membres
  selectedTeamDetail = signal<{ id: number; name: string; createdBy: string; members: string[] } | null>(null);
  isLoadingMembers = signal(false);

  constructor(
    private fb: FormBuilder,
    private teamService: TeamService,
  ) {
    this.createTeamForm = this.fb.group({
      name: ['', Validators.required],
    });
  }

  teamsResource = rxResource({
    stream: () => this.teamService.getAllTeams(),
  });

  toggleMembers(teamId: number): void {
    if (this.selectedTeamId() === teamId) {
      // Masquer si on clique sur la même équipe
      this.selectedTeamId.set(null);
      this.selectedTeamDetail.set(null);
    } else {
      // Charger les données de la nouvelle équipe sélectionnée
      this.selectedTeamId.set(teamId);
      this.isLoadingMembers.set(true);
      this.selectedTeamDetail.set(null);

      this.teamService.getTeamById(teamId).subscribe({
        next: (data) => {
          this.selectedTeamDetail.set(data);
          this.isLoadingMembers.set(false);
        },
        error: (err) => {
          this.errorMessage.set(err.error || 'Erreur lors du chargement des membres');
          this.isLoadingMembers.set(false);
        }
      });
    }
  }

  onCreateTeam(): void {
    if (this.createTeamForm.invalid) {
      return;
    }

    this.message.set('');
    this.errorMessage.set('');

    this.teamService.createTeam(this.createTeamForm.value).subscribe({
      next: () => {
        this.message.set('Équipe créée avec succès !');
        this.createTeamForm.reset();
        this.teamsResource.reload();
      },
      error: (err) => this.errorMessage.set(err.error || 'Erreur lors de la création'),
    });
  }

  onJoinTeam(teamId: number): void {
    this.message.set('');
    this.errorMessage.set('');

    this.teamService.joinTeam(teamId).subscribe({
      next: (msg) => {
        this.message.set(msg);
        this.teamsResource.reload();
        if (this.selectedTeamId() === teamId) {
          this.toggleMembers(teamId); // Recharger la liste si l'équipe est ouverte
        }
      },
      error: (err) =>
        this.errorMessage.set(err.error || 'Erreur lors de la tentative de rejoindre'),
    });
  }

  onLeaveTeam(): void {
    this.message.set('');
    this.errorMessage.set('');

    this.teamService.leaveTeam().subscribe({
      next: (msg) => {
        this.message.set(msg);
        this.teamsResource.reload();
        if (this.selectedTeamId() !== null) {
          this.toggleMembers(this.selectedTeamId()!);
        }
      },
      error: (err) => this.errorMessage.set(err.error || 'Erreur lors de la sortie'),
    });
  }
}
