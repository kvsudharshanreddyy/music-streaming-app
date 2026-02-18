import { Pipe, PipeTransform } from '@angular/core';
import { Song } from '../models/music.models';

@Pipe({
    name: 'songFilter',
    standalone: true
})
export class SongFilterPipe implements PipeTransform {

    transform(songs: Song[], filterType: 'genre' | 'artist' | 'album' | 'all', filterValue: string): Song[] {
        if (!songs || !filterValue) {
            return songs;
        }

        const value = filterValue.toLowerCase();

        return songs.filter(song => {
            switch (filterType) {
                case 'genre':
                    return (song.genre?.toLowerCase().includes(value));
                case 'artist':
                    return song.artistName.toLowerCase().includes(value);
                case 'album':
                    return song.albumTitle.toLowerCase().includes(value);
                case 'all':
                default:
                    return song.title.toLowerCase().includes(value) ||
                        song.artistName.toLowerCase().includes(value) ||
                        song.albumTitle.toLowerCase().includes(value) ||
                        (song.genre?.toLowerCase().includes(value) ?? false);
            }
        });
    }

}
