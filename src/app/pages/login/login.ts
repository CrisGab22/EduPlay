import { CommonModule } from '@angular/common';
import { Component, signal, effect } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class LoginComponent {
  username = signal('');
  password = signal('');
  isSubmitting = signal(false);

  form = new FormGroup({
      username: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      password: new FormControl<string>('', {
        nonNullable: true,
        validators: [Validators.required]
      }),
    });;

  constructor() {
    this.form.valueChanges.subscribe(values => {
      this.username.set(values.username ?? '');
      this.password.set(values.password ?? '');
    });
  }

  login() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    alert('Se procederá a validar las credenciales de acceso');
    this.isSubmitting.set(false);
  }
}