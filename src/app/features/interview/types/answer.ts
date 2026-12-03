/**
 * src/app/features/interview/types/answer.ts
 */

export interface InterviewAnswer {
    id: number;

    question_id: number;

    question: string | null;

    answer: string;

    /** 0–100, set by the AI evaluation when the interview is submitted. */
    score: number | null;

    feedback: string | null;

    created_at: string;
}
