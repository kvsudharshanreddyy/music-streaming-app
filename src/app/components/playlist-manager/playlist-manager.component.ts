import { Component, OnInit, ViewChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { PlaylistService } from '../../services/playlist.service';
import { MusicService } from '../../services/music.service';
import { Playlist, Song } from '../../models/music.models';
import { forkJoin, map } from 'rxjs';

import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

@Component({
    selector: 'app-playlist-manager',
    standalone: true,
    imports: [CommonModule, FormsModule, MatListModule, MatButtonModule, MatIconModule, MatInputModule, MatFormFieldModule, MatDialogModule, MatSnackBarModule],
    templateUrl: './playlist-manager.component.html',
    styleUrl: './playlist-manager.component.css'
})
export class PlaylistManagerComponent implements OnInit {
    @ViewChild('deleteConfirmDialog') deleteConfirmTemplate!: TemplateRef<any>;
    playlists: Playlist[] = [];
    selectedPlaylist: Playlist | null = null;
    playlistSongs: Song[] = [];
    newPlaylistName: string = '';

    constructor(
        private playlistService: PlaylistService,
        private musicService: MusicService,
        private dialog: MatDialog,
        private snackBar: MatSnackBar
    ) { }

    ngOnInit(): void {
        this.playlistService.playlists$.subscribe(playlists => {
            this.playlists = playlists;
            if (this.selectedPlaylist) {
                this.selectPlaylist(this.selectedPlaylist.id);
            }
        });
    }

    createPlaylist(): void {
        if (this.newPlaylistName.trim()) {
            this.playlistService.createPlaylist(this.newPlaylistName);
            this.snackBar.open(`Playlist "${this.newPlaylistName}" created!`, 'Close', { duration: 3000 });
            this.newPlaylistName = '';
        }
    }

    selectPlaylist(id: string): void {
        const playlist = this.playlists.find(p => p.id === id);
        if (playlist) {
            this.selectedPlaylist = playlist;
            this.musicService.getSongs().subscribe(allSongs => {
                this.playlistSongs = allSongs.filter(s => playlist.songIds.includes(s.id));
            });
        }
    }

    removeSong(songId: string): void {
        if (this.selectedPlaylist) {
            this.playlistService.removeSongFromPlaylist(this.selectedPlaylist.id, songId);
            this.snackBar.open(`Song removed from playlist.`, 'Close', { duration: 3000 });
        }
    }

    deletePlaylist(id: string): void {
        const dialogRef = this.dialog.open(this.deleteConfirmTemplate);

        dialogRef.afterClosed().subscribe(result => {
            if (result === true) {
                this.playlistService.deletePlaylist(id);
                this.snackBar.open(`Playlist deleted.`, 'Close', { duration: 3000 });
                if (this.selectedPlaylist?.id === id) {
                    this.selectedPlaylist = null;
                    this.playlistSongs = [];
                }
            }
        });
    }
}
