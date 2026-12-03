/**
 * src/app/features/interview/pages/InterviewSessionPage.tsx
 */

import { useState } from "react";
import { useNavigate , useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";

import { useInterview } from "../hooks/useInterview";
import { useQuestions } from "../hooks/useQuestions";
import { useSubmitAnswer } from "../hooks/useSubmitAnswer";
import { useSubmitInterview } from "../hooks/useSubmitInterview";
import ErrorMessage from "@/app/shared/components/ErrorMessage";
import { getErrorMessage } from "@/app/shared/utils/errorHandler";

import InterviewProgress from "../components/session/InterviewProgress";
import QuestionCard from "../components/session/QuestionCard";
import AnswerEditor from "../components/session/AnswerEditor";
import SessionNavigation from "../components/session/SessionNavigation";

export default function InterviewSessionPage() {

    const navigate = useNavigate();
    
    const { interviewId } = useParams();

    const {
        data: interview,
        isLoading: interviewLoading,
        isError,
    } = useInterview(Number(interviewId));

    const {
        data: questions = [],
        isLoading: questionsLoading,
    } = useQuestions(Number(interviewId));

    const [currentIndex, setCurrentIndex] = useState(0);

    const [answers, setAnswers] = useState<Record<number, string>>({});

    const [submitError, setSubmitError] = useState<string | null>(null);

    // Hooks must run before any early return (Rules of Hooks).
    const submitAnswer = useSubmitAnswer();
    const submitInterview = useSubmitInterview();

    if (interviewLoading || questionsLoading) {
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

    if (questions.length === 0) {
        return (
            <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6">
                <h2 className="text-lg font-semibold text-yellow-700">
                    No interview questions found.
                </h2>
            </div>
        );
    }

    const currentQuestion = questions[currentIndex];

    function handleAnswerChange(value: string) {
        setAnswers((previous) => ({
            ...previous,
            [currentQuestion.id]: value,
        }));
    }

    function handlePrevious() {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1);
        }
    }

    function handleNext() {

        const answer = answers[currentQuestion.id] ?? "";

        submitAnswer.mutate(
            {
                questionId: currentQuestion.id,
                answer,
            },
            {
                onSuccess: () => {
                    if (currentIndex < questions.length - 1) {
                        setCurrentIndex((previous) => previous + 1);
                    }
                },
            }
        );
    }

    async function handleSubmit() {

        if (!interview) {
            return;
        }

        setSubmitError(null);

        const answer = (answers[currentQuestion.id] ?? "").trim();

        if (!answer) {
            setSubmitError("Please answer this question before submitting.");
            return;
        }

        try {
            // The last question has no "Next" step, so save its answer here.
            await submitAnswer.mutateAsync({
                questionId: currentQuestion.id,
                answer,
            });

            await submitInterview.mutateAsync(interview.id);

            navigate(`/portal/interviews/${interview.id}/report`);
        } catch (error) {
            setSubmitError(getErrorMessage(error));
        }
    }

    return (
        <div className="space-y-6">
            <button
                onClick={() =>
                    navigate(`/portal/interviews/${interview.id}`)
                }
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-violet-600"
            >
                <ArrowLeft size={18} />
                Back
            </button>        
        
            <div className="mx-auto max-w-4xl space-y-8">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold">
                        {interview.title}
                    </h1>
                    <p className="text-sm text-slate-500">
                        Answer each question as if you are speaking in a real interview.<br /> 
                        Take your time and be as clear as possible.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                        <span>{interview.type.name}</span>
                        <span>•</span>
                        <span>{interview.difficulty.name}</span>
                        <span>•</span>
                        <span>{questions.length} Questions</span>
                    </div>
                </div>

                <InterviewProgress
                    current={currentIndex + 1}
                    total={questions.length}
                />

                <QuestionCard
                    question={currentQuestion}
                />

                <AnswerEditor
                    value={
                        answers[currentQuestion.id] ?? ""
                    }
                    onChange={handleAnswerChange}
                />

                <ErrorMessage message={submitError ?? undefined} />

                <SessionNavigation
                    current={currentIndex + 1}
                    total={questions.length}
                    onPrevious={handlePrevious}
                    onNext={handleNext}
                    onSubmit={handleSubmit}
                    isLoading={submitAnswer.isPending || submitInterview.isPending}
                />

            </div>
        </div>
    );

}