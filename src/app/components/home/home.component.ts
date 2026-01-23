import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MusicService } from '../../services/music.service';
import { PlayerService } from '../../services/player.service';
import { Song, Artist } from '../../models/music.models';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule],
    templateUrl: './home.component.html',
    styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
    featuredSongs: Song[] = [];
    popularArtists: Artist[] = [];

    constructor(
        private musicService: MusicService,
        private playerService: PlayerService
    ) { }

    ngOnInit(): void {
        this.musicService.getSongs().subscribe(songs => {
            this.featuredSongs = songs;
        });
        this.musicService.getArtists().subscribe(artists => {
            this.popularArtists = artists;
        });
    }

    playSong(song: Song): void {
        this.playerService.playSong(song);
    }
}
