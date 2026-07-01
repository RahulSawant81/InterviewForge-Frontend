/**
 * src\app\features\interview\components\workspace\InterviewActionCard.tsx
 */

import { PlayCircle, Sparkles, FileText,} from "lucide-react";

import Button from "@/app/shared/components/Button";
import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";

import { Interview } from "../../types/interview";

interface Props {
    interview: Interview;
    onGenerateQuestions: () => void;
    onStartInterview: () => void;
    isGenerating?: boolean;
    isStarting?: boolean;
}

export default function InterviewActionCard({
    interview,
    onGenerateQuestions,
    onStartInterview,
    isGenerating = false,
    isStarting = false,
}: Props) {
    return (
        <Card>
            <CardHeader
                title="Interview Actions"
                description="Manage your interview workflow."
            />
            <CardBody>
                <div className="space-y-4">
                    <Button
                        variant="primary"
                        fullWidth
                        disabled={isGenerating}
                        onClick={onGenerateQuestions}
                    >
                        <Sparkles size={18} />

                        {isGenerating
                            ? "Generating..."
                            : "Generate AI Questions"}
                    </Button>
                    <Button
                        variant="secondary"
                        fullWidth
                        disabled={isStarting}
                        onClick={onStartInterview}
                    >
                        <PlayCircle size={18} />

                        {isStarting
                            ? "Starting..."
                            : interview.status.value === "in_progress"
                                ? "Resume Interview"
                                : "Start Interview"}
                    </Button>
                    <Button
                        variant="outline"
                        fullWidth
                        disabled
                    >
                        <FileText size={18} />
                        View Report
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
}