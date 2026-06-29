/**
 * src/app/features/profile/components/ProfileStats.tsx
 */

import { useDashboardStats } from "@/app/features/dashboard/candidate/hooks/useDashboardStats";

export default function ProfileStats() {
    const {
        data: stats,
        isLoading,
    } = useDashboardStats();

    return (
        <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <h2 className="text-4xl font-bold">
                    {isLoading ? "--" : stats?.resume_count ?? 0}
                </h2>

                <p className="text-gray-500">
                    Resumes
                </p>
            </div>

            <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <h2 className="text-4xl font-bold">
                    {isLoading ? "--" : stats?.interview_count ?? 0}
                </h2>

                <p className="text-gray-500">
                    Interviews
                </p>
            </div>

            <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <h2 className="text-4xl font-bold">
                    {isLoading ? "--" : stats?.report_count ?? 0}
                </h2>

                <p className="text-gray-500">
                    Reports
                </p>
            </div>

        </div>
    );

}
