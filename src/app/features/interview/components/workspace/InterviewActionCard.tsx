/**
 * src\app\features\interview\components\workspace\InterviewActionCard.tsx
 */

import { PlayCircle, Sparkles, FileText,} from "lucide-react";
import { useNavigate } from "react-router-dom";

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
    const navigate = useNavigate();
    const status = interview.status.value;
    const isCompleted = status === "completed";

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
                        disabled={isGenerating || isCompleted}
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
                        disabled={isStarting || isCompleted}
                        onClick={onStartInterview}
                    >
                        <PlayCircle size={18} />

                        {isStarting
                            ? "Starting..."
                            : isCompleted
                                ? "Interview Completed"
                                : status === "started"
                                    ? "Resume Interview"
                                    : "Start Interview"}
                    </Button>
                    <Button
                        variant="outline"
                        fullWidth
                        disabled={!isCompleted}
                        onClick={() =>
                            navigate(`/portal/interviews/${interview.id}/report`)
                        }
                    >
                        <FileText size={18} />
                        View Report
                    </Button>
                </div>
            </CardBody>
        </Card>
    );
}