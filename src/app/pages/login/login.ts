import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth';
import { Routes } from '../../types/enums/Routes';
import { Router } from '@angular/router';
import { SnackbarService } from '../../services/snackbar';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export default class LoginComponent {
  constructor(
    private readonly _authService: AuthService,
    private readonly _router: Router,
    private readonly snackbarService: SnackbarService
  ) {
    if (this._authService.isAuthenticated()) {
      this._router.navigate([Routes.Home]);
    }
  }

  isSubmitting = signal(false);

  form = new FormGroup({
    username: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    password: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required],
    }),
  });


  get username() {
    return this.form.controls.username.value;
  }

  get password() {
    return this.form.controls.password.value;
  }

  login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const success = this._authService.login(this.username, this.password);

    if (!success) {
      this.snackbarService.error('Credenciales incorrectas');
    }else {
      this.snackbarService.success('¡Acceso concedido!');
      this._router.navigate([Routes.Home]);
    }
    this.isSubmitting.set(false);
  }
}