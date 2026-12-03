/**
 * src/app/features/interview/types/report.ts
 */

import { Interview } from "./interview";

export interface InterviewReport {
    id: number;

    interview_id: number;

    /** 0–100. Laravel's decimal cast sends it as a string. */
    overall_score: number | string;

    strengths: string[];

    weaknesses: string[];

    recommendations: string[];

    created_at: string;
}

export interface SubmitInterviewResponse {
    interview: Interview;
    report: InterviewReport;
}
