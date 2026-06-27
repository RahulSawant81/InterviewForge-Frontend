import { api } from "@/app/api/client";

export const dashboardService = {

    async getStats() {

        const response =
            await api.get(
                "/dashboard/stats"
            );

        return response.data.data;
    },
};