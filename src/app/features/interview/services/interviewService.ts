/**
 * services/interviewService.ts
 */

import { api } from "@/app/api/client";
import { Interview, CreateInterviewRequest, } from "../types/interview";
import { InterviewReport, SubmitInterviewResponse } from "../types/report";

export const interviewService = {

    async getInterviews(): Promise<Interview[]> {

        const response = await api.get(
            "/interviews"
        );

        return response.data.data as Interview[];
    },

    async getInterview(interviewId: number) {
        const response = await api.get(
            `/interviews/${interviewId}`
        );

        return response.data.data;
    },

    async createInterview(data: CreateInterviewRequest): Promise<Interview> {
        const response = await api.post(
            "/interviews",
            data
        );

        return response.data.data as Interview;
    },

    async generateQuestions(interviewId: number) {
        const response = await api.post(
            `/interviews/${interviewId}/generate-questions`
        );

        return response.data.data;
    },

      async startInterview(interviewId: number): Promise<Interview> {

        const response = await api.post(
            `/interviews/${interviewId}/start`
        );

        return response.data.data as Interview;
    },

    async getQuestions(interviewId: number): Promise<any[]> {

        const response = await api.get(
            `/interviews/${interviewId}/questions`
        );

        return response.data.data;
    },

    async submitInterview(interviewId: number): Promise<SubmitInterviewResponse> {

        const response = await api.post(
            `/interviews/${interviewId}/submit`
        );

        return response.data.data as SubmitInterviewResponse;
    },

    async getReport(interviewId: number): Promise<InterviewReport> {

        const response = await api.get(
            `/interviews/${interviewId}/report`
        );

        return response.data.data as InterviewReport;
    },
};