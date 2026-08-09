import { Component, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EvaluationService } from '../../services/evaluation';

@Component({
  selector: 'app-jury',
  imports: [ReactiveFormsModule],
  templateUrl: './jury.html',
  styleUrl: './jury.css'
})
export class Jury {

  evaluationForm: FormGroup;
  message = signal('');
  errorMessage = signal('');
  selectedProjectId = signal<number | null>(null);

  constructor(
    private fb: FormBuilder,
    private evaluationService: EvaluationService
  ) {
    this.evaluationForm = this.fb.group({
      score: [null, [Validators.required, Validators.min(0), Validators.max(20)]],
      comment: ['']
    });
  }

  projectsResource = rxResource({
    stream: () => this.evaluationService.getProjectsToEvaluate()
  });

  selectProject(projectId: number): void {
    this.selectedProjectId.set(projectId);
    this.evaluationForm.reset();
    this.message.set('');
    this.errorMessage.set('');
  }

  onSubmit(): void {
    const projectId = this.selectedProjectId();
    if (this.evaluationForm.invalid || !projectId) {
      return;
    }

    this.message.set('');
    this.errorMessage.set('');

    const request = {
      projectId: projectId,
      score: this.evaluationForm.value.score,
      comment: this.evaluationForm.value.comment
    };

    this.evaluationService.evaluateProject(request).subscribe({
      next: () => {
        this.message.set('Évaluation enregistrée avec succès !');
        this.evaluationForm.reset();
        this.selectedProjectId.set(null);
      },
      error: () => this.errorMessage.set('Erreur lors de l\'enregistrement de la note')
    });
  }
}
