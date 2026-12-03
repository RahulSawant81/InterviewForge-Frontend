/**
 * src/app/features/resume/components/ResumeCard.tsx
 */

import { useNavigate } from "react-router-dom";
import type { Resume } from "../types/resume";
import { FileText, Download, Brain, Trash2, Loader2 } from "lucide-react";
import { useDeleteResume } from "../hooks/useDeleteResume";
import { useAnalyzeResume } from "../hooks/useAnalyzeResume";

interface Props {
    resume: Resume;
}

export default function ResumeCard({ resume }: Props) {
    const deleteResume = useDeleteResume();
    const analyzeResume = useAnalyzeResume();
    const navigate = useNavigate();

    const handleAnalyze = () => {
        analyzeResume.mutate(resume.id, {
            onSuccess: () => {
                navigate(`/portal/resumes/${resume.id}/analysis`);
            },
        });
    };

    return (
        <div className="flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
                <div className="rounded-xl bg-blue-100 p-3">
                    <FileText size={24} className="text-blue-600" />
                </div>

                <div className="min-w-0">
                    <h3 className="font-semibold">{resume.title}</h3>
                    <p className="mt-1 text-sm text-gray-500 overflow-hidden text-ellipsis whitespace-nowrap">
                        {resume.original_filename}
                    </p>
                    <p className="text-xs text-gray-400">{resume.file_size_human}</p>
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                <a
                    href={resume.file_url}
                    download
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                >
                    <Download size={16} />
                    Download
                </a>

                <button
                    onClick={handleAnalyze}
                    disabled={analyzeResume.isPending}
                    className="flex items-center gap-1 rounded-lg border px-3 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
                >
                    {analyzeResume.isPending ? (
                        <Loader2 size={16} className="animate-spin" />
                    ) : (
                        <Brain size={16} />
                    )}
                    {analyzeResume.isPending ? "Analyzing..." : "Analyze"}
                </button>

                <button
                    onClick={() => {
                        if (window.confirm("Delete this resume?")) {
                            deleteResume.mutate(resume.id);
                        }
                    }}
                    className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                    <Trash2 size={16} />
                    Delete
                </button>
            </div>            
        </div>
    );
}