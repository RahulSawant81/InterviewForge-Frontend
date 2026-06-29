/**
 * services/interviewService.ts
 */

import { api } from "@/app/api/client";

import { Interview, CreateInterviewRequest, } from "../types/interview";

export const interviewService = {

    async getInterviews(): Promise<Interview[]> {

        const response = await api.get(
            "/interviews"
        );

        return response.data.data as Interview[];
    },

    async createInterview(
        data: CreateInterviewRequest
    ): Promise<Interview> {

        const response = await api.post(
            "/interviews",
            data
        );

        return response.data.data as Interview;
    },

};