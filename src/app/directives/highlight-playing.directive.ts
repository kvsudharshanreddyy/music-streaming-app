import { Directive, ElementRef, Input, OnDestroy, Renderer2 } from '@angular/core';
import { PlayerService } from '../services/player.service';
import { Song } from '../models/music.models';
import { Subscription } from 'rxjs';

@Directive({
    selector: '[appHighlightPlaying]',
    standalone: true
})
export class HighlightPlayingDirective implements OnDestroy {
    @Input('appHighlightPlaying') song: Song | null = null;
    private sub: Subscription;

    constructor(
        private el: ElementRef,
        private renderer: Renderer2,
        private playerService: PlayerService
    ) {
        this.sub = this.playerService.currentSong$.subscribe(current => {
            this.updateHighlight(current);
        });
    }

    ngOnDestroy() {
        this.sub.unsubscribe();
    }

    private updateHighlight(currentSong: Song | null) {
        if (currentSong && this.song && currentSong.id === this.song.id) {
            this.renderer.addClass(this.el.nativeElement, 'now-playing-highlight');
            this.renderer.setStyle(this.el.nativeElement, 'background-color', 'rgba(255, 64, 129, 0.1)');
            this.renderer.setStyle(this.el.nativeElement, 'border-left', '4px solid #ff4081');
        } else {
            this.renderer.removeClass(this.el.nativeElement, 'now-playing-highlight');
            this.renderer.removeStyle(this.el.nativeElement, 'background-color');
            this.renderer.removeStyle(this.el.nativeElement, 'border-left');
        }
    }

}
