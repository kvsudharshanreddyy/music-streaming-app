import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Song, Artist, Album } from '../models/music.models';
import { SONGS, ARTISTS, ALBUMS } from '../data/mock-data';

@Injectable({
  providedIn: 'root'
})
export class MusicService {

  getSongs(): Observable<Song[]> {
    return of(SONGS);
  }

  getArtists(): Observable<Artist[]> {
    return of(ARTISTS);
  }

  getAlbums(): Observable<Album[]> {
    return of(ALBUMS);
  }

  getArtistById(id: string): Observable<Artist | undefined> {
    return of(ARTISTS.find(a => a.id === id));
  }

  getSongsByArtist(artistId: string): Observable<Song[]> {
    return of(SONGS.filter(s => s.artistId === artistId));
  }

  getSongById(id: string): Observable<Song | undefined> {
    return of(SONGS.find(s => s.id === id));
  }
}
