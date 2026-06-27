// src/app/features/profile/services/profileService.ts
import { api } from "@/app/api/client";

import type { Profile } from "../types/profile";

export const profileService = {

    async getProfile(): Promise<Profile> {

        const response =
            await api.get(
                "/profile"
            );

        return response.data.data;
    },

};
