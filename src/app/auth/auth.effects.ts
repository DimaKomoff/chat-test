import { effect, inject, Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { AuthActions } from "./auth.actions";
import { catchError, of, take } from "rxjs";
import { BackendService } from "../core/services/bakend.service";
import { AuthState } from "./auth.state";
import { IUser } from "./auth.model";

@Injectable({
    providedIn: 'root'
})
export class AuthEffects {
    private readonly actions = inject(AuthActions);
    private readonly backendService = inject(BackendService);
    private readonly router = inject(Router);
    private readonly authState = inject(AuthState);
    private socket = this.backendService.socketConnect();

    constructor() {
        this.checkSelf();

        effect(() => {
            const dto = this.actions.login();

            if (dto) {
                this.backendService.login(dto).pipe(take(1)).subscribe(user => {
                    this.login(user);
                })
            }
         });

         effect(() => {
            const dto = this.actions.signup();

            if (dto) {
                this.backendService.signup(dto).pipe(take(1)).subscribe(user => {
                    this.login(user);
                })
            }
         });

         effect(() => {
            const logout = this.actions.logout();

            if (logout !== 0) {
                this.logout();
            }
         });
    }

    private checkSelf(): void {
        this.backendService.self().pipe(
            take(1),
            catchError(() => of(null))
        ).subscribe(user => {
            if (user) {
                this.login(user);
            } else {
                this.authState.setUser(null);
            }
        });
    }

    private async login(user: IUser) {
        this.socket.connect();
        const res = await this.socket.emitWithAck("channel:list", {
            size: 100,
        });

        this.authState.setUser({
            ...user,
            channels: res.data
        });

        this.router.navigate(['/chat', res.data[0].id])
    }

    private async logout() {
        this.backendService.logout().pipe(take(1)).subscribe(res => {
            this.authState.setUser(null);

            this.router.navigate(['/login']);
        })
    }
}