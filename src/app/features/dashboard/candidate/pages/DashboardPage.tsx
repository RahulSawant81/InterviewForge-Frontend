/**
 * app/features/dashboard/candidate/pages/DashboardPage.tsx
 */

import { Link } from "react-router-dom";
import {
    ArrowRight,
    BriefcaseBusiness,
    FileText,
    Sparkles,
    TrendingUp,
} from "lucide-react";

import Button from "@/app/shared/components/Button";
import { useAuthStore } from "@/app/store/authStore";
import { calculateProfileCompletion } from "@/app/features/profile/utils/profileCompletion";
import { useDashboardStats } from "@/app/features/dashboard/candidate/hooks/useDashboardStats";
import { isProfileIncomplete } from "@/app/features/profile/utils/isProfileIncomplete";

export default function DashboardPage() {
    const user = useAuthStore(
        (state) => state.user
    );

    const completion = calculateProfileCompletion(
        user?.profile ?? null
    );

    const needsProfileSetup = isProfileIncomplete(
        user?.profile
    );

    const {
        data: stats,
        isLoading,
    } = useDashboardStats();

    const needsResumeUpload =
        !isLoading &&
        (stats?.resume_count ?? 0) === 0;

    return (
        <div className="space-y-6">
            {(needsProfileSetup || needsResumeUpload) && (
                <div className="rounded-[2rem] border border-amber-200 bg-amber-50 p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-700">
                        Setup Required
                    </p>
                    <h2 className="mt-3 text-2xl font-bold text-slate-900">
                        Complete your profile and upload your resume
                    </h2>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">
                        Finish your current profile details and add at least one resume to unlock better interview recommendations and analysis.
                    </p>

                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                        <Link to="/portal/profile">
                            <Button className="min-w-[190px]">
                                Update Profile
                            </Button>
                        </Link>

                        <Link to="/portal/resumes">
                            <Button variant="outline" className="min-w-[190px]">
                                Upload Resume
                            </Button>
                        </Link>
                    </div>
                </div>
            )}

            <div className="rounded-[2rem] border border-slate-200 bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.16),_transparent_30%),linear-gradient(135deg,_#ffffff,_#f8fafc)] p-6 shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                            Progress Overview
                        </p>
                        <h1 className="mt-3 text-3xl font-bold text-slate-900">
                            Welcome back, {user?.name}
                        </h1>

                        <p className="mt-2 max-w-2xl text-slate-600">
                            Keep your profile sharp, upload stronger resumes, and practice interviews with a focused plan.
                        </p>
                    </div>

                    <Link to="/portal/interviews/create">
                        <Button className="min-w-[220px]">
                            Start New Interview
                        </Button>
                    </Link>
                </div>

                <div className="mt-6 rounded-3xl border border-slate-200 bg-white/80 p-5">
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

                    <p className="mt-3 text-sm text-slate-500">
                        Complete your profile to unlock better interview personalization and resume recommendations.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm text-slate-500">
                            Total Resumes
                        </h3>
                        <FileText size={18} className="text-violet-500" />
                    </div>

                    <p className="mt-3 text-3xl font-bold text-slate-900">
                        {isLoading ? "--" : stats?.resume_count ?? 0}
                    </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm text-slate-500">
                            Interviews
                        </h3>
                        <BriefcaseBusiness size={18} className="text-violet-500" />
                    </div>

                    <p className="mt-3 text-3xl font-bold text-slate-900">
                        {isLoading ? "--" : stats?.interview_count ?? 0}
                    </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm text-slate-500">
                            Reports
                        </h3>
                        <TrendingUp size={18} className="text-violet-500" />
                    </div>

                    <p className="mt-3 text-3xl font-bold text-slate-900">
                        {isLoading ? "--" : stats?.report_count ?? 0}
                    </p>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm text-slate-500">
                            Profile Completion
                        </h3>
                        <Sparkles size={18} className="text-violet-500" />
                    </div>

                    <p className="mt-3 text-3xl font-bold text-slate-900">
                        {completion}%
                    </p>
                </div>
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900">
                            Next Best Actions
                        </h2>

                        <p className="mt-2 text-slate-500">
                            Build momentum with the highest-impact steps first.
                        </p>
                    </div>

                    <Link
                        to="/portal/profile"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700"
                    >
                        View profile
                        <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                    <Link
                        to="/portal/resumes"
                        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-violet-200 hover:bg-violet-50/60"
                    >
                        <h3 className="font-semibold text-slate-900">
                            Upload a stronger resume
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Add or refine resumes to improve your analysis and interview targeting.
                        </p>
                    </Link>

                    <Link
                        to="/portal/interviews"
                        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-violet-200 hover:bg-violet-50/60"
                    >
                        <h3 className="font-semibold text-slate-900">
                            Continue interview practice
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Review your existing interview sessions or launch a new one.
                        </p>
                    </Link>

                    <Link
                        to="/portal/profile"
                        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-violet-200 hover:bg-violet-50/60"
                    >
                        <h3 className="font-semibold text-slate-900">
                            Complete your profile
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Better profile data means better AI recommendations across the app.
                        </p>
                    </Link>
                </div>
            </div>
        </div>
    );
}
