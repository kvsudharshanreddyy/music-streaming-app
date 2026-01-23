import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SongListComponent } from './components/song-list/song-list.component';
import { ArtistDetailComponent } from './components/artist-detail/artist-detail.component';
import { PlaylistManagerComponent } from './components/playlist-manager/playlist-manager.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'songs', component: SongListComponent },
    { path: 'artist/:id', component: ArtistDetailComponent },
    { path: 'playlists', component: PlaylistManagerComponent },
    { path: '**', redirectTo: '' }
];
