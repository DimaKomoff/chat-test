// login.page.ts
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { TypedFormGroup } from '../../core/models/form.model';
import { LoginFormModel } from './login.model';
import { LOGIN_FORM_CONFIG } from './login.constant';
import { AuthActions } from '@auth/auth.actions';
import { AuthState } from '@auth/auth.state';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  readonly fields = LOGIN_FORM_CONFIG;

  private authActions = inject(AuthActions);
  private authState = inject(AuthState);

  readonly form: TypedFormGroup<LoginFormModel> = new FormGroup({
    username: new FormControl('', { nonNullable: true }),
    password: new FormControl('', { nonNullable: true })
  });

  readonly loading = signal(false);
  readonly error = signal(false);

  constructor() {
    this.fields.forEach(field => {
      this.form.controls[field.key].addValidators(field.validators);
    });
  }

  login(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    this.authActions.dispatchLogin(this.form.getRawValue());
  }
}
