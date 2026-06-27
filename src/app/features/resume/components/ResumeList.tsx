/**
 * src\app\features\resume\components\ResumeList.tsx
 */

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";
import EmptyState from "@/app/shared/components/EmptyState";

import { useResumes } from "../hooks/useResumes";
import ResumeCard from "./ResumeCard";

export default function ResumeList() {
    const {
        data: resumes,
        isLoading,
    } = useResumes();

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (!resumes?.length) {
        return (
            <EmptyState
                title="No Resumes Found"
                description="Upload your first resume to begin."
            />
        );
    }

    return (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {resumes.map(
                (resume) => (
                    <ResumeCard
                        key={resume.id}
                        resume={resume}
                    />
                )
            )}

        </div>
    );
}
