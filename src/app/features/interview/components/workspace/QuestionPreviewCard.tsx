/**
 * src/app/features/interview/components/workspace/QuestionPreviewCard.tsx
 */

import { ListChecks } from "lucide-react";

import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";
import Button from "@/app/shared/components/Button";
import LoadingSpinner from "@/app/shared/components/LoadingSpinner";

import { useQuestions } from "../../hooks/useQuestions";

interface Props {
    interviewId: number;
}

export default function QuestionPreviewCard({interviewId}: Props) {

    const {
        data: questions = [],
        isLoading,
    } = useQuestions(interviewId);

    if (isLoading) {
        return (
            <Card>
                <CardHeader
                    title="Question Preview"
                    description="Loading questions..."
                    icon={<ListChecks size={20} />}
                />
                <CardBody>
                    <LoadingSpinner />
                </CardBody>
            </Card>
        );
    } 
    return (
        <Card>
            <CardHeader
                title="Question Preview"
                description={`${questions.length} AI-generated question(s)`}
                icon={<ListChecks size={20} />}
            />

            <CardBody>
                {questions.length === 0 ? (
                    <div className="py-10 text-center">
                        <p className="text-lg font-semibold text-slate-700">
                            No questions generated
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            Click <strong>Generate AI Questions</strong> to create interview questions.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="space-y-3">
                            {questions.slice(0, 5).map((question) => (
                                <div
                                    key={question.id}
                                    className="flex items-start gap-4 rounded-xl border border-slate-200 p-4"
                                >

                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-700">
                                        {question.sequence}
                                    </div>

                                    <p className="flex-1 font-medium text-slate-800">
                                        {question.question}
                                    </p>

                                </div>
                            ))}
                        </div>
                        {questions.length > 5 && (
                            <div className="flex justify-end">
                                <Button variant="secondary">
                                    View All Questions
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </CardBody>
        </Card>
    );
}