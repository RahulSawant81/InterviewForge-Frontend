/**
 * src/app/features/interviews/types/interview.ts
 */
export interface InterviewOption {
    value: string;
    name: string;
}

export interface Interview {
    id: number;

    title: string;

    type: InterviewOption;

    difficulty: InterviewOption;

    status: InterviewOption;

    technologies: string[];

    total_questions: number;

    started_at: string | null;

    completed_at: string | null;

    created_at: string;
}

export interface CreateInterviewRequest {
    title: string;
    type: string;
    difficulty: string;
    technologies: string[];
    total_questions: number;
}