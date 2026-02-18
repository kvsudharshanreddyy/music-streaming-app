import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, shareReplay, of, catchError, throwError } from 'rxjs';
import { Song, Artist, Album } from '../models/music.models';
// @ts-ignore
import * as musicData from '../../m.json';

interface MusicData {
  songs: Song[];
  artists: Artist[];
  albums: Album[];
}

@Injectable({
  providedIn: 'root'
})
export class MusicService {
  private dataUrl = '/assets/music-data.json';
  private cache$: Observable<MusicData> | null = null;

  constructor(private http: HttpClient) { }

  private getData(): Observable<MusicData> {
    if (!this.cache$) {
      const cacheBuster = `?t=${new Date().getTime()}`;
      this.cache$ = this.http.get<MusicData>(this.dataUrl + cacheBuster).pipe(
        shareReplay(1),
        catchError(err => {
          console.error('Error fetching music data, using fallback:', err);
          const data = (musicData as any).default || musicData;
          return of(data as unknown as MusicData);
        })
      );
    }
    return this.cache$;
  }

  getSongs(): Observable<Song[]> {
    return this.getData().pipe(map(data => data.songs));
  }

  getArtists(): Observable<Artist[]> {
    return this.getData().pipe(map(data => data.artists));
  }

  getAlbums(): Observable<Album[]> {
    return this.getData().pipe(map(data => data.albums));
  }

  getArtistById(id: string): Observable<Artist | undefined> {
    return this.getArtists().pipe(map(artists => artists.find(a => a.id === id)));
  }

  getSongsByArtist(artistId: string): Observable<Song[]> {
    return this.getSongs().pipe(map(songs => songs.filter(s => s.artistId === artistId)));
  }

  getSongById(id: string): Observable<Song | undefined> {
    return this.getSongs().pipe(map(songs => songs.find(s => s.id === id)));
  }
}
