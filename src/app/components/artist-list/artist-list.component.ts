import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MusicService } from '../../services/music.service';
import { Artist } from '../../models/music.models';

@Component({
  selector: 'app-artist-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule],
  template: `
    <div class="artist-list-container">
      <h1>All Artists</h1>
      <div class="artist-grid">
        <mat-card *ngFor="let artist of artists" class="artist-card">
          <mat-card-header>
            <mat-card-title>{{ artist.name }}</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p class="bio-preview">{{ artist.bio | slice:0:80 }}...</p>
          </mat-card-content>
          <mat-card-actions>
            <button mat-flat-button class="view-details-btn" [routerLink]="['/artist', artist.id]">
              View Details
            </button>
          </mat-card-actions>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .artist-list-container {
      padding: 3rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .artist-list-container h1 {
      font-family: 'Outfit', sans-serif;
      font-size: 2.5rem;
      margin-bottom: 2rem;
    }
    .artist-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 2rem;
    }
    .artist-card {
      background: rgba(255, 255, 255, 0.03) !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      border-radius: 16px !important;
      padding: 1rem;
      transition: all 0.3s ease;
    }
    .artist-card:hover {
      transform: translateY(-5px);
      background: rgba(255, 255, 255, 0.05) !important;
      border-color: var(--accent-primary) !important;
    }
    mat-card-title {
      font-size: 1.5rem !important;
      font-weight: 700 !important;
      margin-bottom: 1rem;
      color: white !important;
    }
    .bio-preview {
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.95rem;
      line-height: 1.5;
    }
    .view-details-btn {
      background-color: white !important;
      color: black !important;
      font-weight: 700 !important;
      width: 100%;
      border-radius: 8px !important;
      padding: 0.5rem !important;
    }
    mat-card-actions {
      padding: 1rem 0 0 0 !important;
    }
  `]
})
export class ArtistListComponent implements OnInit {
  artists: Artist[] = [];

  constructor(private musicService: MusicService) { }

  ngOnInit(): void {
    this.musicService.getArtists().subscribe(artists => this.artists = artists);
  }
}
