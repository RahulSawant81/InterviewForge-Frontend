/**
 * src/app/features/interview/pages/InterviewReportPage.tsx
 */

import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";
import ErrorMessage from "@/app/shared/components/ErrorMessage";
import { getErrorMessage } from "@/app/shared/utils/errorHandler";

import ScoreCard from "@/app/features/resume-analysis/components/ScoreCard";
import AnalysisListCard from "@/app/features/resume-analysis/components/AnalysisListCard";

import { useInterview } from "../hooks/useInterview";
import { useInterviewReport } from "../hooks/useInterviewReport";
import { useInterviewAnswers } from "../hooks/useInterviewAnswers";
import AnswerReviewList from "../components/report/AnswerReviewList";

export default function InterviewReportPage() {

    const { interviewId } = useParams();
    const id = Number(interviewId);

    const {
        data: interview,
        isLoading: interviewLoading,
    } = useInterview(id);

    const isCompleted = interview?.status.value === "completed";

    // Only completed interviews have a meaningful report; asking earlier
    // would make the backend generate one from a half-finished interview.
    const {
        data: report,
        isLoading: reportLoading,
        error,
    } = useInterviewReport(id, isCompleted);

    // Fetched after the report so the per-answer AI scores are filled in.
    const { data: answers = [] } = useInterviewAnswers(id, !!report);

    if (interviewLoading || (isCompleted && reportLoading)) {
        return <LoadingSpinner />;
    }

    if (!interview) {
        return <ErrorMessage message="Interview not found." />;
    }

    return (
        <div className="space-y-6">
            <Link
                to={`/portal/interviews/${interview.id}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-violet-600"
            >
                <ArrowLeft size={18} />
                Back to interview
            </Link>

            <div>
                <h1 className="text-3xl font-bold">
                    Interview Report
                </h1>
                <p className="mt-2 text-gray-500">
                    {interview.title} · {interview.type.name} · {interview.difficulty.name}
                </p>
            </div>

            {!isCompleted ? (
                <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6 text-yellow-700">
                    Finish and submit this interview to see your report.
                </div>
            ) : error || !report ? (
                <ErrorMessage
                    message={error ? getErrorMessage(error) : "Report not available yet."}
                />
            ) : (
                <div className="grid gap-6">
                    <ScoreCard
                        score={Number(report.overall_score)}
                        title="Interview Score"
                        labels={["Excellent", "Good", "Needs Improvement"]}
                    />

                    <div className="grid gap-6 lg:grid-cols-3">
                        <AnalysisListCard
                            title="Strengths"
                            items={report.strengths ?? []}
                            type="strength"
                        />
                        <AnalysisListCard
                            title="Weaknesses"
                            items={report.weaknesses ?? []}
                            type="weakness"
                        />
                        <AnalysisListCard
                            title="Recommendations"
                            items={report.recommendations ?? []}
                            type="recommendation"
                        />
                    </div>

                    <AnswerReviewList answers={answers} />
                </div>
            )}
        </div>
    );
}
