/**
 * src/app/features/interview/pages/ReportsPage.tsx
 *
 * Lists the user's completed interviews, each linking to its report.
 */

import { Link } from "react-router-dom";
import { BarChart3, ChevronRight } from "lucide-react";

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";
import EmptyState from "@/app/shared/components/EmptyState";

import { useInterviews } from "../hooks/useInterviews";

export default function ReportsPage() {

    const { data: interviews = [], isLoading } = useInterviews();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    const completed = interviews
        .filter((interview) => interview.status.value === "completed")
        .sort((a, b) =>
            (b.completed_at ?? "").localeCompare(a.completed_at ?? "")
        );

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">
                    Reports
                </h1>
                <p className="mt-2 text-gray-600">
                    AI feedback for every interview you have completed.
                </p>
            </div>

            {completed.length === 0 ? (
                <EmptyState
                    title="No reports yet"
                    description="Complete and submit an interview to get your first report."
                />
            ) : (
                <ul className="divide-y rounded-2xl border bg-white shadow-sm">
                    {completed.map((interview) => (
                        <li key={interview.id}>
                            <Link
                                to={`/portal/interviews/${interview.id}/report`}
                                className="flex items-center gap-4 p-5 transition hover:bg-slate-50"
                            >
                                <BarChart3
                                    size={22}
                                    className="shrink-0 text-violet-600"
                                />
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-semibold">
                                        {interview.title}
                                    </p>
                                    <p className="text-sm text-gray-500">
                                        {interview.type.name} · {interview.difficulty.name}
                                        {interview.completed_at &&
                                            ` · ${new Date(interview.completed_at).toLocaleDateString()}`}
                                    </p>
                                </div>
                                <ChevronRight
                                    size={18}
                                    className="shrink-0 text-gray-400"
                                />
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
