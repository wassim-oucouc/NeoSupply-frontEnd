export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  prenom: string;
  nom: string;
  email: string;
  password: string;
  roles?: string[];
  active?: boolean;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
}
