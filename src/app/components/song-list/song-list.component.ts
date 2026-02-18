import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MusicService } from '../../services/music.service';
import { PlayerService } from '../../services/player.service';
import { PlaylistService } from '../../services/playlist.service';
import { HighlightPlayingDirective } from '../../directives/highlight-playing.directive';
import { Song, Playlist } from '../../models/music.models';
import { FormsModule } from '@angular/forms';
import { SongFilterPipe } from '../../pipes/song-filter.pipe';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
    selector: 'app-song-list',
    standalone: true,
    imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatMenuModule, HighlightPlayingDirective, SongFilterPipe, FormsModule, MatFormFieldModule, MatInputModule],
    templateUrl: './song-list.component.html',
    styleUrl: './song-list.component.css'
})
export class SongListComponent implements OnInit {
    songs: Song[] = [];
    searchTerm: string = '';
    playlists: Playlist[] = [];
    displayedColumns: string[] = ['play', 'title', 'artist', 'duration', 'actions'];

    constructor(
        private musicService: MusicService,
        private playerService: PlayerService,
        private playlistService: PlaylistService
    ) { }

    ngOnInit(): void {
        this.musicService.getSongs().subscribe(songs => this.songs = songs);
        this.playlistService.playlists$.subscribe(playlists => this.playlists = playlists);
    }

    playSong(song: Song): void {
        this.playerService.playSong(song);
    }

    addToPlaylist(playlistId: string, songId: string): void {
        this.playlistService.addSongToPlaylist(playlistId, songId);
    }

    formatDuration(seconds: number): string {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
}
