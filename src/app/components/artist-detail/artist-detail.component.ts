import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MusicService } from '../../services/music.service';
import { PlayerService } from '../../services/player.service';
import { Artist, Song } from '../../models/music.models';

@Component({
    selector: 'app-artist-detail',
    standalone: true,
    imports: [CommonModule, MatButtonModule, MatIconModule, MatListModule],
    templateUrl: './artist-detail.component.html',
    styleUrl: './artist-detail.component.css'
})
export class ArtistDetailComponent implements OnInit {
    artist: Artist | null = null;
    songs: Song[] = [];

    constructor(
        private route: ActivatedRoute,
        private musicService: MusicService,
        private playerService: PlayerService
    ) { }

    ngOnInit(): void {
        this.route.params.subscribe(params => {
            const id = params['id'];
            if (id) {
                this.musicService.getArtistById(id).subscribe(artist => {
                    this.artist = artist || null;
                });
                this.musicService.getSongsByArtist(id).subscribe(songs => {
                    this.songs = songs;
                });
            }
        });
    }

    playSong(song: Song): void {
        this.playerService.playSong(song);
    }
}
