import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { Routes } from '../../types/enums/Routes';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
  constructor(
    protected _authService: AuthService,
    protected _router: Router
  ) {}

  getLoginButtonText(): string {
    return this._authService.isAuthenticated() ? 'Logout' : 'Login'
  }

  onAboutClick() {
      this._router.navigate([Routes.About]);
  }

  onLoginClick() {
    if (this._authService.isAuthenticated()) {
      this._authService.logout();
    } 
    this._router.navigate([Routes.Login]);
  }
}
