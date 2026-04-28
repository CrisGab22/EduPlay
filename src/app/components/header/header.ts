import { Component, inject, computed } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { Routes } from '../../types/enums/Routes';
import { SnackbarService } from '../../services/snackbar';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
  private readonly authService = inject(AuthService);
  private readonly snackbarService = inject(SnackbarService);
  private readonly router = inject(Router);

  readonly isAuthenticated = this.authService.isAuthenticated;
  readonly username = computed(() => this.authService.currentUser()?.username ?? '');

  onAboutClick() {
    this.router.navigate([Routes.About]);
  }

  onLoginClick() {
    if (this.authService.isAuthenticated()) {
      this.authService.logout();
      this.snackbarService.info('Sesión cerrada');
    }
    this.router.navigate([Routes.Login]);
  }
}