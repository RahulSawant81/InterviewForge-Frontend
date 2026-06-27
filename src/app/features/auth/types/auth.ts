/** 
 * app/features/auth/types/auth.ts
 */

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
}

export interface UserRole {
    id: number;
    name: string;
}

export interface UserProfile {
    id: number;
    headline: string | null;
    experience_years: string | null;
    current_company: string | null;
    bio: string | null;
}

export interface AuthUser {
    id: number;
    name: string;
    email: string;
    role: UserRole;

    permissions: string[];

    profile: UserProfile | null;

}

export interface LoginResponse {
    token: string;
    user: AuthUser;
}
