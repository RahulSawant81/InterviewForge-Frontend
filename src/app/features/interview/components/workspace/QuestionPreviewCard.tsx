/**
 * src/app/features/interview/components/workspace/QuestionPreviewCard.tsx
 */

import { ListChecks } from "lucide-react";

import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";
import Button from "@/app/shared/components/Button";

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
                    <p className="text-sm text-slate-500">
                        Loading questions...
                    </p>
                </CardBody>
            </Card>
        );
    } 
    return (
        <Card>
            <CardHeader
                title="Question Preview"
                description="Review the generated interview questions."
                icon={<ListChecks size={20} />}
            />

            <CardBody>
                {questions.length === 0 ? (
                    <div className="py-10 text-center">
                        <p className="text-lg font-medium text-slate-700">
                            No questions generated yet
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                            Generate AI questions to begin your interview.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="space-y-3">
                            {questions.slice(0, 5).map((question) => (
                                <div
                                    key={question.id}
                                    className="rounded-lg border p-4"
                                >
                                    <p className="font-medium">
                                        {question.sequence}. {question.question}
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