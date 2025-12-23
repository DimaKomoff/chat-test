import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ILoginDto, IUser } from "./auth.model";
import { environment } from "@environments/environment";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private readonly baseApiUrl = environment.baseApiUrl;

    private readonly http = inject(HttpClient);

    login(dto: ILoginDto): Observable<IUser> {
        return this.http.post<IUser>(`${this.baseApiUrl}/login`, dto);
    }
}