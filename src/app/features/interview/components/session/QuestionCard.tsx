/**
 * src/app/features/interview/components/session/QuestionCard.tsx
 */

import { MessageSquareQuote } from "lucide-react";

import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";

import { Question } from "../../types/question";

interface Props {
    question: Question;
}

export default function QuestionCard({
    question,
}: Props) {

    return (

        <Card>

            <CardHeader
                title={`Question ${question.sequence}`}
                description="Read the question carefully before answering."
                icon={<MessageSquareQuote size={20} />}
            />

            <CardBody>

                <p className="text-lg leading-8 text-slate-700">

                    {question.question}

                </p>

            </CardBody>

        </Card>

    );

}