//

import { useParams } from "react-router-dom";
import { RefreshCw } from "lucide-react";

import LoadingSpinner from "@/app/shared/components/LoadingSpinner";
import { useResumeAnalysis } from "../hooks/useResumeAnalysis";
import { useAnalyzeResume } from "../hooks/useAnalyzeResume";
import SummaryCard from "../components/SummaryCard";
import ScoreCard from "../components/ScoreCard";
import SkillsCard from "../components/SkillsCard";
import AnalysisListCard from "../components/AnalysisListCard";


export default function ResumeAnalysisPage() {

    const { resumeId } = useParams();

    const { data: analysis, isLoading, } = useResumeAnalysis(Number(resumeId));

    const analyzeResume = useAnalyzeResume(Number(resumeId));

    if (isLoading) {
        return <LoadingSpinner />;
    }

    if (!analysis) {
        return (
            <div>
                No analysis found.
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                <div>

                    <h1 className="text-3xl font-bold">
                        Resume Analysis
                    </h1>

                    <p className="mt-2 text-gray-500">
                        AI-powered resume insights.
                    </p>

                </div>

                {analysis.summary && (
                    <button
                        onClick={() => analyzeResume.mutate()}
                        disabled={analyzeResume.isPending}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        <RefreshCw
                            className={
                                analyzeResume.isPending
                                    ? "animate-spin"
                                    : ""
                            }
                            size={16}
                        />

                        {analyzeResume.isPending
                            ? "Analyzing..."
                            : "Re-Analyze"}

                    </button>
                )}
            </div>

            <div className="grid gap-6">

                <SummaryCard
                    summary={analysis.summary}
                    isGenerating={analyzeResume.isPending}
                    onGenerate={() => analyzeResume.mutate()}
                />
                <ScoreCard
                    score={Number(
                        analysis.overall_score
                    )}
                />
                <SkillsCard
                    title="Skills Found"
                    items={analysis.skills}
                />
                <SkillsCard
                    title="Missing Skills"
                    items={analysis.missing_skills}
                />
                <div className="grid gap-6 lg:grid-cols-3">
                    <AnalysisListCard
                        title="Strengths"
                        items={analysis.strengths}
                        type="strength"
                    />
                    <AnalysisListCard
                        title="Weaknesses"
                        items={analysis.weaknesses}
                        type="weakness"
                    />
                    <AnalysisListCard
                        title="Recommendations"
                        items={analysis.recommendations}
                        type="recommendation"
                    />

                </div>
            </div>
        </div>
    );

}
