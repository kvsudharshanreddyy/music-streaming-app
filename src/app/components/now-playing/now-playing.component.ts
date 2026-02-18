import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../services/player.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-now-playing',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatProgressBarModule],
  template: `
    <div class="now-playing-container" *ngIf="playerService.currentSong$ | async as song; else noSong">
      <div class="album-art-container">
        <img [src]="song.imageUrl" [alt]="song.title" class="album-art">
      </div>
      
      <div class="song-info">
        <h1>{{ song.title }}</h1>
        <h2>{{ song.artistName }}</h2>
        <h3>{{ song.albumTitle }}</h3>
      </div>

      <div class="controls">
         <button mat-fab color="primary" (click)="playerService.togglePlay()">
            <mat-icon>{{ (playerService.isPlaying$ | async) ? 'pause' : 'play_arrow' }}</mat-icon>
         </button>
      </div>
      
      <div class="progress-container">
        <mat-progress-bar mode="determinate" [value]="getProgress()"></mat-progress-bar>
        <div class="time-labels">
            <span>{{ formatTime(currentTime) }}</span>
            <span>{{ formatTime(duration) }}</span>
        </div>
      </div>

    </div>
    <ng-template #noSong>
      <div class="empty-state">
        <mat-icon>music_note</mat-icon>
        <p>No song playing</p>
      </div>
    </ng-template>
  `,
  styles: [`
    .now-playing-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px;
      text-align: center;
      perspective: 1000px;
    }
    .album-art-container {
      margin-bottom: 40px;
      box-shadow: 0 20px 50px rgba(0,0,0,0.5);
      border-radius: 20px;
      overflow: hidden;
      transform: rotateY(-10deg) rotateX(5deg);
      transition: all 0.5s ease;
    }
    .album-art-container:hover {
      transform: rotateY(0deg) rotateX(0deg) scale(1.05);
      box-shadow: 0 30px 60px rgba(0,0,0,0.6), 0 0 40px rgba(0, 242, 255, 0.2);
    }
    .album-art {
      width: 350px;
      height: 350px;
      object-fit: cover;
    }
    .song-info h1 { margin: 10px 0 5px; font-size: 2em; }
    .song-info h2 { margin: 0 0 5px; color: #aaa; font-size: 1.5em; }
    .song-info h3 { margin: 0 0 20px; color: #777; font-weight: normal; }
    
    .controls { margin-bottom: 30px; }
    
    .progress-container { width: 100%; max-width: 500px; }
    .time-labels { display: flex; justify-content: space-between; margin-top: 5px; color: #888; font-size: 0.9em; }
    
    .empty-state { text-align: center; margin-top: 100px; color: #777; }
    .empty-state mat-icon { font-size: 64px; width: 64px; height: 64px; margin-bottom: 20px; }
  `]
})
export class NowPlayingComponent {
  currentTime = 0;
  duration = 0;

  constructor(public playerService: PlayerService) {
    this.playerService.currentTime$.subscribe(t => this.currentTime = t);
    this.playerService.duration$.subscribe(d => this.duration = d);
  }

  getProgress(): number {
    if (this.duration === 0) return 0;
    return (this.currentTime / this.duration) * 100;
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }
}
