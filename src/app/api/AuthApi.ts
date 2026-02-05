import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/AuthModel';
import { environment } from '../environment';

@Injectable({
  providedIn: 'root'
})
export class AuthApi {
  private apiUrl: string = environment.apiUrl;

  constructor(private http: HttpClient) { }

  registerUser(registerRequest: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/api/auth/register`, registerRequest);
  }

  loginUser(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/api/auth/login`, loginRequest);
  }
}
