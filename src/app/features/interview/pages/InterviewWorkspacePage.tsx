/**
 * src/app/features/interview/pages/InterviewWorkspacePage.tsx
 */

import { useNavigate, useParams } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";

import { useInterview } from "../hooks/useInterview";
import { useGenerateQuestions } from "../hooks/useGenerateQuestions";
import { useStartInterview } from "../hooks/useStartInterview";

import InterviewHeader from "../components/workspace/InterviewHeader";
import InterviewSummaryCard from "../components/workspace/InterviewSummaryCard";
import InterviewTechnologyCard from "../components/workspace/InterviewTechnologyCard";
import InterviewActionCard from "../components/workspace/InterviewActionCard";
import QuestionPreviewCard from "../components/workspace/QuestionPreviewCard";

export default function InterviewWorkspacePage() {

    const { interviewId } = useParams();
    const queryClient = useQueryClient();
    const generateQuestions = useGenerateQuestions();
    const navigate = useNavigate();
    const startInterview = useStartInterview();

    const {
        data: interview,
        isLoading,
        isError,
    } = useInterview(Number(interviewId));

    function handleGenerateQuestions() {
        if (!interview) {
            return;
        }
        generateQuestions.mutate(interview.id, {
            onSuccess: () => {
                queryClient.invalidateQueries({
                    queryKey: [
                        "interview",
                        interview.id,
                    ],
                });
            },
        });
    }

    function handleStartInterview() {
        if (!interview) {
            return;
        }

        startInterview.mutate(interview.id, {
            onSuccess: () => {
                navigate(
                    `/portal/interviews/${interview.id}/session`
                );
            },
        });
    }

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (isError || !interview) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-6">
                <h2 className="text-lg font-semibold text-red-600">
                    Interview not found
                </h2>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <InterviewHeader
                interview={interview}
            />
            <div className="grid gap-6 lg:grid-cols-2">
                <InterviewSummaryCard
                    interview={interview}
                />
                <InterviewTechnologyCard
                    interview={interview}
                />
            </div>
            
            <InterviewActionCard
                interview={interview}
                onGenerateQuestions={handleGenerateQuestions}
                onStartInterview={handleStartInterview}
                isGenerating={generateQuestions.isPending}
                isStarting={startInterview.isPending}
            />
            
            <QuestionPreviewCard
                interviewId={interview.id}
            />
           
        </div>
    );
}