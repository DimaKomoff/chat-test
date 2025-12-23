import { Inject, Injectable, signal } from "@angular/core";
import { IUser } from "./auth.model";

@Injectable({
    providedIn: 'root'
})
export class AuthState {
    private _user = signal<IUser>(undefined);

    user = this._user.asReadonly();

    setUser(user: IUser) {
        this._user.set(user);
    }
}