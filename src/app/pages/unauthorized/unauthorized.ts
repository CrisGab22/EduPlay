import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Routes } from '../../types/enums/Routes';
import { AuthService } from '../../services/auth';


@Component({
  selector: 'app-unauthorized',
  imports: [],
  templateUrl: './unauthorized.html',
  styleUrl: './unauthorized.css',
})
export default class UnauthorizedComponent {
  isAuthenticated = false;
  constructor(
    private readonly _router: Router,
    private readonly _authService: AuthService
  ) {
    this.isAuthenticated = this._authService.isAuthenticated();
  }
  

  redirect() {
    if (this.isAuthenticated) {
      this._router.navigate([Routes.Home]);
    } else {
      this._router.navigate([Routes.Login]);
    }
  }

  getTextButton(): string {
    return this.isAuthenticated ? 'Home' : 'Login';
  }
}
