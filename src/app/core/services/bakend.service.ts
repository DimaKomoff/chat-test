import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ILoginDto, IUser } from "@auth/auth.model";
import { environment } from "@environments/environment";
import { Observable } from "rxjs";

import { io, Socket } from "socket.io-client";

@Injectable({
    providedIn: 'root'
})
export class BackendService {
    private readonly baseApiUrl = environment.baseApiUrl;

    private readonly http = inject(HttpClient);

    self(): Observable<IUser> {
        return this.http.get<IUser>(`${this.baseApiUrl}/self`, {
            credentials: 'include'
        });
    }

    login(dto: ILoginDto): Observable<IUser> {
        return this.http.post<IUser>(`${this.baseApiUrl}/login`, dto, {
            credentials: 'include'
        });
    }

    signup(dto: ILoginDto): Observable<IUser> {
        return this.http.post<IUser>(`${this.baseApiUrl}/signup`, dto, {
            credentials: 'include'
        });
    }

    logout(): Observable<IUser> {
        return this.http.post<IUser>(`${this.baseApiUrl}/logout`, null, {
            credentials: 'include'
        });
    }

    socketConnect(): Socket {
        return io(this.baseApiUrl, {
            autoConnect: false,
            withCredentials: true,
            path: "/socket.io/"
        });
    }
}