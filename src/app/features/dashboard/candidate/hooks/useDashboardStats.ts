import { useQuery } from "@tanstack/react-query";

import { dashboardService } from "@/app/features/dashboard/candidate/services/dashboardService";

export function useDashboardStats() {

    return useQuery({

        queryKey: ["dashboard-stats"],

        queryFn: () =>
            dashboardService.getStats(),
    });
}