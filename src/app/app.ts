import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { SongPlayerComponent } from './components/song-player/song-player.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, SongPlayerComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="content-area">
      <router-outlet></router-outlet>
    </main>
    <app-song-player></app-song-player>
  `,
  styles: [`
    .content-area {
      padding-bottom: 110px; /* Space for player */
    }
  `]
})
export class AppComponent {
  title = 'music-streaming-app';
}
