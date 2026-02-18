import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface UserPreferences {
    theme: 'light' | 'dark';
    favorites: string[]; // Song IDs
}

@Injectable({
    providedIn: 'root'
})
export class UserService {
    private readonly STORAGE_KEY = 'music_app_prefs';

    private preferencesSubject = new BehaviorSubject<UserPreferences>(this.loadPreferences());
    preferences$ = this.preferencesSubject.asObservable();

    constructor() { }

    private loadPreferences(): UserPreferences {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        return saved ? JSON.parse(saved) : { theme: 'dark', favorites: [] };
    }

    updatePreferences(prefs: Partial<UserPreferences>) {
        const current = this.preferencesSubject.value;
        const updated = { ...current, ...prefs };
        this.preferencesSubject.next(updated);
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(updated));
        this.applyTheme(updated.theme);
    }

    toggleFavorite(songId: string) {
        const current = this.preferencesSubject.value;
        const favorites = current.favorites.includes(songId)
            ? current.favorites.filter(id => id !== songId)
            : [...current.favorites, songId];

        this.updatePreferences({ favorites });
    }

    isFavorite(songId: string): boolean {
        return this.preferencesSubject.value.favorites.includes(songId);
    }

    private applyTheme(theme: 'light' | 'dark') {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
        } else {
            document.body.classList.remove('dark-theme');
        }
    }
}
