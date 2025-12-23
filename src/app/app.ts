import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { AuthService } from '@auth/auth.service';
import { AuthState } from '@auth/auth.state';
import { AuthActions } from '@auth/auth.actions';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private authState = inject(AuthState);
  private authActions = inject(AuthActions);

  user = this.authState.user;

  protected readonly title = signal('Chat app');

  logout() {
    this.authActions.dispatchLogout();
  }
}
