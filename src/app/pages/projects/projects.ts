import { Component, computed, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../services/project';
import { Project } from '../../models/project.model';

@Component({
  selector: 'app-projects',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projectForm: FormGroup;
  message = signal('');
  errorMessage = signal('');
  editingProjectId = signal<number | null>(null);

  selectedFiles = new Map<number, File>();
  uploadMessage = signal('');

  constructor(
    private fb: FormBuilder,
    private projectService: ProjectService,
  ) {
    this.projectForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      githubLink: [''],
    });
  }

  projectsResource = rxResource({
    stream: () => this.projectService.getAllProjects(),
  });

  deadlineResource = rxResource({
    stream: () => this.projectService.getDeadline(),
  });

  isDeadlinePassed = computed(() => {
    const deadline = this.deadlineResource.value();
    if (!deadline) return false;
    return new Date() > new Date(deadline);
  });

  onSubmit(): void {
    if (this.projectForm.invalid || this.isDeadlinePassed()) {
      return;
    }

    this.message.set('');
    this.errorMessage.set('');

    const editingId = this.editingProjectId();
    const request$ = editingId
      ? this.projectService.updateProject(editingId, this.projectForm.value)
      : this.projectService.submitProject(this.projectForm.value);

    request$.subscribe({
      next: () => {
        this.message.set(
          editingId ? 'Projet modifié avec succès !' : 'Projet soumis avec succès !',
        );
        this.projectForm.reset();
        this.editingProjectId.set(null);
        this.projectsResource.reload();
      },
      error: (err) => this.errorMessage.set(err.error || 'Une erreur est survenue'),
    });
  }

  startEdit(project: Project): void {
    this.editingProjectId.set(project.id);
    this.projectForm.patchValue({
      title: project.title,
      description: project.description,
      githubLink: project.githubLink,
    });
  }

  cancelEdit(): void {
    this.editingProjectId.set(null);
    this.projectForm.reset();
  }

  onFileSelected(event: Event, projectId: number): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.selectedFiles.set(projectId, file);
    }
  }

  onUpload(projectId: number): void {
    const file = this.selectedFiles.get(projectId);
    if (!file) {
      return;
    }

    this.uploadMessage.set('');

    this.projectService.uploadFile(projectId, file).subscribe({
      next: () => {
        this.uploadMessage.set('Fichier envoyé avec succès !');
        this.selectedFiles.delete(projectId);
        this.projectsResource.reload();
      },
      error: (err) => this.uploadMessage.set(err.error || 'Erreur lors de l\'envoi du fichier'),
    });
  }
}
