export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role?: 'ADMIN' | 'PARTICIPANT' | 'JURY';
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  role: 'ADMIN' | 'PARTICIPANT' | 'JURY';
}
