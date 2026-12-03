/**
 * src/app/features/interview/components/report/AnswerReviewList.tsx
 *
 * Each question with the candidate's answer and the AI's score and feedback.
 */

import { MessageSquareText } from "lucide-react";

import { InterviewAnswer } from "../../types/answer";

interface Props {
    answers: InterviewAnswer[];
}

function scoreClass(score: number) {
    if (score >= 80) return "bg-green-100 text-green-700";
    if (score >= 60) return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
}

export default function AnswerReviewList({ answers }: Props) {

    if (answers.length === 0) {
        return null;
    }

    return (
        <section className="space-y-4">
            <h2 className="text-xl font-semibold">
                Your Answers
            </h2>

            <ol className="space-y-4">
                {answers.map((item, index) => (
                    <li
                        key={item.id}
                        className="rounded-2xl border bg-white p-6 shadow-sm"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <p className="font-semibold text-slate-900">
                                <span className="mr-2 text-violet-600">
                                    Q{index + 1}.
                                </span>
                                {item.question ?? "Question"}
                            </p>

                            {item.score !== null && (
                                <span
                                    className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${scoreClass(item.score)}`}
                                >
                                    {item.score}/100
                                </span>
                            )}
                        </div>

                        <p className="mt-3 whitespace-pre-line text-slate-700">
                            {item.answer || (
                                <span className="italic text-slate-400">
                                    No answer
                                </span>
                            )}
                        </p>

                        {item.feedback && (
                            <div className="mt-4 flex gap-3 rounded-xl bg-violet-50 p-4 text-sm text-violet-900">
                                <MessageSquareText
                                    size={18}
                                    className="mt-0.5 shrink-0"
                                />
                                <p>{item.feedback}</p>
                            </div>
                        )}
                    </li>
                ))}
            </ol>
        </section>
    );
}
