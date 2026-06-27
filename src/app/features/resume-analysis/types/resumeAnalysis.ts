export interface ResumeAnalysis {
    id: number;
    resume_id: number;

    summary: string[];
    
    overall_score: number;
    skills: string[];

    strengths: string[];

    weaknesses: string[];

    recommendations: string[];

    missing_skills: string[];

    created_at: string;
    updated_at: string;

}
