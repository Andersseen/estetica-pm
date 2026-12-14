import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import { persistVoltTheme } from '@voltui/components';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  /** The script in index.html already applied the `dark` class before hydration. */
  readonly dark = signal(this.doc.documentElement.classList.contains('dark'));

  setDark(dark: boolean) {
    this.dark.set(dark);
    persistVoltTheme({ dark }, undefined, this.doc);
  }

  toggle() {
    this.setDark(!this.dark());
  }
}
