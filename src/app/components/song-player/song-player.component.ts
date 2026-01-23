import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { PlayerService } from '../../services/player.service';
import { Song } from '../../models/music.models';

@Component({
    selector: 'app-song-player',
    standalone: true,
    imports: [CommonModule, MatSliderModule, MatButtonModule, MatIconModule, FormsModule],
    templateUrl: './song-player.component.html',
    styleUrl: './song-player.component.css'
})
export class SongPlayerComponent implements OnInit {
    currentSong: Song | null = null;
    isPlaying = false;
    currentTime = 0;
    duration = 0;

    constructor(private playerService: PlayerService) { }

    ngOnInit(): void {
        this.playerService.currentSong$.subscribe(song => this.currentSong = song);
        this.playerService.isPlaying$.subscribe(playing => this.isPlaying = playing);
        this.playerService.currentTime$.subscribe(time => this.currentTime = time);
        this.playerService.duration$.subscribe(dur => this.duration = dur);
    }

    togglePlay(): void {
        this.playerService.togglePlay();
    }

    onSeek(event: any): void {
        this.playerService.seek(event.target.value);
    }

    formatTime(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}
