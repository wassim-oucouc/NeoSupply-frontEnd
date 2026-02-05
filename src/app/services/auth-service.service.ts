import { Injectable } from '@angular/core';
import { AuthApi } from '../api/AuthApi';
import { LoginRequest, RegisterRequest, AuthResponse } from '../models/AuthModel';
import { Observable } from 'rxjs';
import { TokenStorageService } from './token-storage.service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  constructor(
    private authApi: AuthApi,
    private tokenStorage: TokenStorageService,
    private router: Router
  ) { }

  register(registerRequest: RegisterRequest): Observable<AuthResponse> {
    return this.authApi.registerUser(registerRequest);
  }

  login(loginRequest: LoginRequest): Observable<AuthResponse> {
    return this.authApi.loginUser(loginRequest);
  }

  handleAuthResponse(response: AuthResponse): void {
    if (response.accessToken) {
      console.log('=== AUTH RESPONSE ===');
      console.log('Token received:', response.accessToken);
      this.tokenStorage.saveToken(response.accessToken);

      // Decode JWT and save user data
      const userData = this.decodeToken(response.accessToken);
      console.log('Decoded user data:', userData);
      if (userData) {
        this.tokenStorage.saveUser(userData);
      }
    }
    if (response.refreshToken) {
      this.tokenStorage.saveRefreshToken(response.refreshToken);
    }
  }

  // Decode JWT token to get user info
  private decodeToken(token: string): any {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) {
        console.error('Invalid JWT token format: expected 3 parts, got', parts.length);
        return null;
      }

      const payload = parts[1];
      // Base64Url to Base64
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');

      // Better way to decode base64 to UTF-8
      const decodedStr = decodeURIComponent(atob(base64).split('').map((c) => {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      }).join(''));

      const decoded = JSON.parse(decodedStr);

      console.log('=== JWT PAYLOAD ===', decoded);

      // Extract roles - could be in different formats
      let roles: string[] = [];
      if (decoded.roles) {
        roles = this.extractRoles(decoded.roles);
      } else if (decoded.authorities) {
        roles = this.extractRoles(decoded.authorities);
      } else if (decoded.role) {
        roles = this.extractRoles(decoded.role);
      } else if (decoded.sub && (decoded.sub === 'admin' || decoded.sub.includes('admin'))) {
        roles = ['ROLE_ADMIN'];
      }

      // Robust ID and Email extraction
      let userId = decoded.id || decoded.userId || decoded.user_id || decoded.uid || decoded.sub;

      // Convert to number if it's a string
      if (userId && typeof userId === 'string' && !isNaN(Number(userId))) {
        userId = Number(userId);
      }

      const userEmail = decoded.email || decoded.sub || decoded.username;

      console.log('Extracted user ID:', userId, 'Type:', typeof userId);
      console.log('Extracted email:', userEmail);

      return {
        id: userId,
        email: userEmail,
        prenom: decoded.prenom || decoded.firstName || decoded.name || '',
        nom: decoded.nom || decoded.lastName || '',
        roles: roles
      };
    } catch (e) {
      console.error('Error decoding token:', e);
      return null;
    }
  }

  // Helper to extract roles from various formats
  private extractRoles(rolesData: any): string[] {
    if (!rolesData) return [];

    if (typeof rolesData === 'string') {
      // Handle comma separated strings
      if (rolesData.includes(',')) {
        return rolesData.split(',').map(r => r.trim());
      }
      return [rolesData];
    }

    if (Array.isArray(rolesData)) {
      return rolesData.map((role: any) => {
        if (typeof role === 'string') return role;
        if (role.authority) return role.authority;
        if (role.name) return role.name;
        if (role.role) return role.role;
        return String(role);
      }).filter(r => r);
    }

    return [];
  }

  // Get user roles from stored user data
  getUserRoles(): string[] {
    const user = this.getCurrentUser();
    console.log('=== GET USER ROLES ===');
    console.log('Current user:', user);

    if (!user || !user.roles) {
      console.log('No user or no roles found');
      return [];
    }

    console.log('User roles:', user.roles);
    return Array.isArray(user.roles) ? user.roles : [user.roles];
  }

  hasRole(role: string): boolean {
    const roles = this.getUserRoles();
    console.log(`Checking for role "${role}" in roles:`, roles);

    const hasIt = roles.some(r => {
      const roleStr = String(r || '');
      if (!roleStr) return false;

      const normalizedRole = roleStr.toUpperCase();
      const checkRole = role.toUpperCase();
      return normalizedRole === checkRole ||
        normalizedRole === `ROLE_${checkRole}` ||
        normalizedRole.replace('ROLE_', '') === checkRole.replace('ROLE_', '');
    });

    console.log(`Has role "${role}":`, hasIt);
    return hasIt;
  }

  // Check if user is admin
  isAdmin(): boolean {
    return this.hasRole('ROLE_ADMIN') || this.hasRole('ADMIN');
  }

  // Check if user is client
  isClient(): boolean {
    return this.hasRole('ROLE_CLIENT') || this.hasRole('CLIENT');
  }

  // Check if user is manager
  isManager(): boolean {
    return this.hasRole('ROLE_MANAGER') || this.hasRole('MANAGER') || this.hasRole('ROLE_WAREHOUSE_MANAGER') || this.hasRole('WAREHOUSE_MANAGER');
  }

  // Get redirect URL based on user role
  getRedirectUrlByRole(): string {
    console.log('=== DETERMINING REDIRECT URL ===');

    if (this.isAdmin()) {
      console.log('Redirecting to: /admin/dashboard');
      return '/admin/dashboard';
    }

    if (this.isManager()) {
      console.log('Redirecting to: /manager/dashboard');
      return '/manager/dashboard';
    }

    if (this.isClient()) {
      console.log('Redirecting to: /client/dashboard');
      return '/client/dashboard';
    }

    // FALLBACK: If logged in but no role recognized, try admin by default or stay on dashboard
    if (this.isLoggedIn()) {
      console.warn('User is logged in but no specific role (ADMIN/CLIENT/MANAGER) was identified. Defaulting to /admin/dashboard');
      return '/admin/dashboard';
    }

    console.log('No valid session or role found, redirecting to: /app/login');
    return '/app/login';
  }

  logout(): void {
    this.tokenStorage.clearAll();
    this.router.navigate(['/app/login']);
  }

  isLoggedIn(): boolean {
    return this.tokenStorage.isLoggedIn();
  }

  getCurrentUser(): any {
    let user = this.tokenStorage.getUser();
    const token = this.tokenStorage.getToken();

    console.log('=== GET CURRENT USER ===');
    console.log('User from storage:', user);
    console.log('Token exists:', !!token);

    // If we have a token but no user or no user ID, try to re-decode
    // This handles cases where localStorage might have old/incomplete data
    if (token && (!user || !user.id)) {
      console.log('User ID missing or user data incomplete, attempting to re-decode token...');
      const decodedUser = this.decodeToken(token);
      console.log('Decoded user:', decodedUser);
      if (decodedUser && decodedUser.id) {
        this.tokenStorage.saveUser(decodedUser);
        console.log('User saved to storage with ID:', decodedUser.id);
        return decodedUser;
      } else {
        console.error('Failed to extract user ID from token');
      }
    }
    return user;
  }
}
