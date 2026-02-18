import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SongListComponent } from './components/song-list/song-list.component';
import { ArtistDetailComponent } from './components/artist-detail/artist-detail.component';
import { PlaylistManagerComponent } from './components/playlist-manager/playlist-manager.component';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'songs', component: SongListComponent },
    { path: 'artists', loadComponent: () => import('./components/artist-list/artist-list.component').then(m => m.ArtistListComponent) },
    { path: 'artist/:id', component: ArtistDetailComponent },
    { path: 'playlists', component: PlaylistManagerComponent },
    { path: 'playlists/new', loadComponent: () => import('./components/playlist-create/playlist-form.component').then(m => m.PlaylistFormComponent) },
    { path: 'now-playing', loadComponent: () => import('./components/now-playing/now-playing.component').then(m => m.NowPlayingComponent) },
    { path: 'login', loadComponent: () => import('./components/auth/login.component').then(m => m.LoginComponent) },
    { path: '**', redirectTo: '' }
];
