import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { PlaylistService } from '../../services/playlist.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-playlist-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
    template: `
    <div class="form-container">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Create New Playlist</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="playlistForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="fill" class="full-width">
              <mat-label>Playlist Name</mat-label>
              <input matInput formControlName="name" placeholder="My Awesome Playlist">
              <mat-error *ngIf="playlistForm.get('name')?.hasError('required')">
                Name is required
              </mat-error>
              <mat-error *ngIf="playlistForm.get('name')?.hasError('minlength')">
                Name must be at least 3 characters
              </mat-error>
            </mat-form-field>

            <mat-form-field appearance="fill" class="full-width">
               <mat-label>Description (Optional)</mat-label>
               <textarea matInput formControlName="description"></textarea>
            </mat-form-field>

            <div class="actions">
              <button mat-raised-button color="primary" type="submit" [disabled]="playlistForm.invalid">
                Create
              </button>
              <button mat-button type="button" (click)="onCancel()">Cancel</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
    styles: [`
    .form-container {
      padding: 20px;
      display: flex;
      justify-content: center;
    }
    mat-card {
      width: 500px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 15px;
    }
    .actions {
        display: flex;
        gap: 10px;
    }
  `]
})
export class PlaylistFormComponent {
    playlistForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        private playlistService: PlaylistService,
        private router: Router
    ) {
        this.playlistForm = this.fb.group({
            name: ['', [Validators.required, Validators.minLength(3)]],
            description: ['']
        });
    }

    onSubmit() {
        if (this.playlistForm.valid) {
            const { name } = this.playlistForm.value;
            this.playlistService.createPlaylist(name);
            this.router.navigate(['/playlists']);
        }
    }

    onCancel() {
        this.router.navigate(['/playlists']);
    }
}
