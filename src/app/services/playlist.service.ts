import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Playlist, Song } from '../models/music.models';

@Injectable({
  providedIn: 'root'
})
export class PlaylistService {
  private playlistsSubject = new BehaviorSubject<Playlist[]>([]);
  public playlists$ = this.playlistsSubject.asObservable();

  constructor() {
    // Load from local storage or initialize
    const saved = localStorage.getItem('playlists');
    if (saved) {
      this.playlistsSubject.next(JSON.parse(saved));
    } else {
      const defaultPlaylist: Playlist = {
        id: 'p1',
        name: 'My Favorites',
        songIds: []
      };
      this.playlistsSubject.next([defaultPlaylist]);
    }
  }

  createPlaylist(name: string) {
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name,
      songIds: []
    };
    const updated = [...this.playlistsSubject.value, newPlaylist];
    this.updatePlaylists(updated);
  }

  addSongToPlaylist(playlistId: string, songId: string) {
    const updated = this.playlistsSubject.value.map(p => {
      if (p.id === playlistId && !p.songIds.includes(songId)) {
        return { ...p, songIds: [...p.songIds, songId] };
      }
      return p;
    });
    this.updatePlaylists(updated);
  }

  removeSongFromPlaylist(playlistId: string, songId: string) {
    const updated = this.playlistsSubject.value.map(p => {
      if (p.id === playlistId) {
        return { ...p, songIds: p.songIds.filter(id => id !== songId) };
      }
      return p;
    });
    this.updatePlaylists(updated);
  }

  deletePlaylist(id: string) {
    const updated = this.playlistsSubject.value.filter(p => p.id !== id);
    this.updatePlaylists(updated);
  }

  private updatePlaylists(playlists: Playlist[]) {
    this.playlistsSubject.next(playlists);
    localStorage.setItem('playlists', JSON.stringify(playlists));
  }
}
