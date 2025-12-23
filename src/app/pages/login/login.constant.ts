import { Validators } from '@angular/forms';
import { LoginFormModel } from './login.model';

export type LoginFieldType = 'text' | 'password';

export interface LoginFieldConfig {
  key: keyof LoginFormModel;
  label: string;
  type: LoginFieldType;
  validators: any[];
}

export const LOGIN_FORM_CONFIG: LoginFieldConfig[] = [
  {
    key: 'username',
    label: 'Username',
    type: 'text',
    validators: [Validators.required]
  },
  {
    key: 'password',
    label: 'Password',
    type: 'password',
    validators: [Validators.required, Validators.minLength(8)]
  }
];
