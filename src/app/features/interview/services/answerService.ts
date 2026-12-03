/**
 * src/app/features/interview/services/answerService.ts
 */

import { api } from "@/app/api/client";

import { InterviewAnswer } from "../types/answer";

export const answerService = {

    async submitAnswer(
        questionId: number,
        answer: string
    ) {

        const response = await api.post(
            `/questions/${questionId}/answer`,
            {
                answer,
            }
        );

        return response.data.data;
    },

    async getAnswers(interviewId: number): Promise<InterviewAnswer[]> {

        const response = await api.get(
            `/interviews/${interviewId}/answers`
        );

        return response.data.data as InterviewAnswer[];
    },

};