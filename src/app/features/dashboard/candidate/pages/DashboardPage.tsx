/**
 * app/features/dashboard/candidate/pages/DashboardPage.tsx
 * 
 */

import { useAuthStore } from "@/app/store/authStore";
import { calculateProfileCompletion } from "@/app/features/profile/utils/profileCompletion";
import { useDashboardStats } from "@/app/features/dashboard/candidate/hooks/useDashboardStats";


export default function DashboardPage() {

    const user = useAuthStore(
        (state) => state.user
    );

    const completion = calculateProfileCompletion(
        user?.profile ?? null
    );

    const {
        data: stats,
        isLoading,
    } = useDashboardStats();

    return ( 
        <div className="space-y-6">
            <div className="rounded-lg border bg-white p-6 shadow-sm">
                <h1 className="text-3xl font-bold">
                    Welcome Back, {user?.name}  👋
                </h1>

                <p className="mt-2 text-gray-600">
                    Ready for your next interview?
                </p>

                <div className="mt-6">

                    <div className="mb-2 flex items-center justify-between">

                        <span className="font-medium text-slate-700">
                            Profile Completion
                        </span>

                        <span className="font-semibold text-green-600">
                            {completion}%
                        </span>

                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-200">

                        <div
                            className="h-full rounded-full bg-green-500 transition-all duration-500"
                            style={{
                                width: `${completion}%`,
                            }}
                        />

                    </div>
                </div>                
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                <div className="rounded-lg border bg-white p-6 shadow-sm">
                    <h3 className="text-sm text-gray-500">
                        Total Resumes
                    </h3>

                    <p className="mt-2 text-3xl font-bold">
                        {stats?.resume_count ?? 0}
                    </p>
                </div>

                <div className="rounded-lg border bg-white p-6 shadow-sm">
                    <h3 className="text-sm text-gray-500">
                        Interviews
                    </h3>

                    <p className="mt-2 text-3xl font-bold">
                        {stats?.interview_count ?? 0}
                    </p>
                </div>

                <div className="rounded-lg border bg-white p-6 shadow-sm">
                    <h3 className="text-sm text-gray-500">
                        Reports
                    </h3>

                    <p className="mt-2 text-3xl font-bold">
                        {stats?.report_count ?? 0}
                    </p>
                </div>

                <div className="rounded-lg border bg-white p-6 shadow-sm">
                    <h3 className="text-sm text-gray-500">
                        Profile Completion
                    </h3>

                    <p className="mt-2 text-3xl font-bold">
                         {completion}%
                    </p>
                </div>

            </div>

            <div className="rounded-lg border bg-white p-6 shadow-sm">

                <h2 className="text-2xl font-bold"> 
                    Recent Activity 
                </h2>

                <p className="mt-6 text-gray-500">
                    No activity yet. 
                </p>

                <p className="mt-2 text-sm text-gray-400"> 
                    Start by uploading your first resume. 
                </p> 

                <button className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"> 
                    Upload Resume 

                </button>

            </div>

        </div>
    );
}
