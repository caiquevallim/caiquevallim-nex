import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { SessionStorageService } from './session-storage.service';

export type AppTheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'theme';
  private readonly document = inject(DOCUMENT);
  private readonly session = inject(SessionStorageService);

  readonly theme = signal<AppTheme>(this.loadInitialTheme());
  readonly isDark = computed(() => this.theme() === 'dark');

  constructor() {
    effect(() => {
      const current = this.theme();
      this.applyTheme(current);
      this.session.setItem<AppTheme>(this.storageKey, current);
    });
  }

  toggle(): void {
    this.theme.set(this.isDark() ? 'light' : 'dark');
  }

  setTheme(next: AppTheme): void {
    this.theme.set(next);
  }

  private loadInitialTheme(): AppTheme {
    const stored = this.session.getItem<AppTheme>(this.storageKey);
    if (stored === 'dark' || stored === 'light') return stored;
    return 'dark';
  }

  private applyTheme(theme: AppTheme): void {
    const rootEl = this.document?.documentElement;
    if (!rootEl) return;
    if (theme === 'dark') {
      rootEl.classList.add('theme-dark');
    } else {
      rootEl.classList.remove('theme-dark');
    }
  }
}


