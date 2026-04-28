import { Injectable, signal } from '@angular/core';

export type SnackbarType = 'success' | 'error' | 'info';

export interface SnackbarMessage {
  text: string;
  type: SnackbarType;
}

@Injectable({ providedIn: 'root' })
export class SnackbarService {
  private readonly DURATION_MS = 3000;

  readonly message = signal<SnackbarMessage | null>(null);

  show(text: string, type: SnackbarType = 'info'): void {
    this.message.set({ text, type });
    setTimeout(() => this.message.set(null), this.DURATION_MS);
  }

  success(text: string) { this.show(text, 'success'); }
  error(text: string)   { this.show(text, 'error'); }
  info(text: string)    { this.show(text, 'info'); }
}