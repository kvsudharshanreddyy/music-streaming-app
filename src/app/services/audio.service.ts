import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Song } from '../models/music.models';

@Injectable({
    providedIn: 'root'
})
export class AudioService {
    private currentSongSubject = new BehaviorSubject<Song | null>(null);
    public currentSong$ = this.currentSongSubject.asObservable();

    private isPlayingSubject = new BehaviorSubject<boolean>(false);
    public isPlaying$ = this.isPlayingSubject.asObservable();

    private audio = new Audio();
    private currentTimeSubject = new BehaviorSubject<number>(0);
    public currentTime$ = this.currentTimeSubject.asObservable();

    private durationSubject = new BehaviorSubject<number>(0);
    public duration$ = this.durationSubject.asObservable();

    constructor() {
        this.audio.addEventListener('timeupdate', () => {
            this.currentTimeSubject.next(this.audio.currentTime);
        });

        this.audio.addEventListener('loadedmetadata', () => {
            this.durationSubject.next(this.audio.duration);
        });

        this.audio.addEventListener('ended', () => {
            this.isPlayingSubject.next(false);
            this.currentTimeSubject.next(0);
        });

        this.audio.addEventListener('error', (e) => {
            console.error('Audio playback error', e);
            this.isPlayingSubject.next(false);
        });
    }

    playSong(song: Song) {
        if (this.currentSongSubject.value?.id === song.id) {
            this.resume();
            return;
        }

        this.currentSongSubject.next(song);
        this.audio.src = song.url;
        this.audio.load();
        this.play();
    }

    play() {
        this.audio.play().catch(error => {
            console.error("Error playing audio:", error);
            this.isPlayingSubject.next(false);
        });
        this.isPlayingSubject.next(true);
    }

    pause() {
        this.audio.pause();
        this.isPlayingSubject.next(false);
    }

    resume() {
        this.audio.play().catch(error => {
            console.error("Error resuming audio:", error);
            this.isPlayingSubject.next(false);
        });
        this.isPlayingSubject.next(true);
    }

    seek(time: number) {
        this.audio.currentTime = time;
    }

    togglePlay() {
        if (this.isPlayingSubject.value) {
            this.pause();
        } else {
            if (this.audio.src) {
                this.resume();
            }
        }
    }
}
