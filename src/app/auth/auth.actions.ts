import { Injectable, signal } from "@angular/core";
import { ILoginDto, IUser } from "./auth.model";

@Injectable({
    providedIn: 'root'
})
export class AuthActions {
    private readonly _login = signal<ILoginDto>(undefined);

    private readonly _signup = signal<ILoginDto>(undefined);

    private readonly _logout = signal<number>(0);

    login = this._login.asReadonly();

    logout = this._logout.asReadonly();

    signup = this._signup.asReadonly();

    dispatchLogin(dto: ILoginDto): void {
        this._login.set(dto);
    }

    dispatchLogout(): void {
        this._logout.update(prev => ++prev)
    }

    dispatchSignup(dto: ILoginDto): void {
        this._signup.set(dto);
    }
}