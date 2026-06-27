
/**
 * src/app/features/resume/types/resume.ts
 */
export interface Resume {
    id: number;

    title: string;

    original_filename: string;

    mime_type: string;

    file_size: number;

    file_size_human: string;

    file_url: string;

    created_at: string;

    updated_at: string;
}
