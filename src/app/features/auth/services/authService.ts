/**
 * src\app\features\auth\services\authService.ts
 */

import { api } from "@/app/api/client";
import type { LoginRequest, RegisterRequest, LoginResponse } from "../types/auth";

export const authService = {
    async login(
        payload: LoginRequest
    ): Promise<LoginResponse> {

        const response = await api.post(
            "/login",
            payload
        );

        return response.data.data;
    },

    async register(
        payload: RegisterRequest
    ){
        const response = await api.post(
            "/register",
            payload
        );

        return response.data;
    },

    async logout() {

        const response = await api.post(
            "/logout"
        );
        return response.data;
    },

    async me() {

        const response = await api.get(
             "/me"
        );

        return response.data;          
    
    },
};