import {
    Calendar,
    Clock3,
    FileQuestion,
    Layers,
} from "lucide-react";

import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";

import { Interview } from "../../types/interview";

interface Props {
    interview: Interview;
}

export default function InterviewSummaryCard({
    interview,
}: Props) {
    return (
        <Card>
            <CardHeader
                title="Interview Summary"
                description="Overview of the interview configuration."
            />
            <CardBody>
                <div className="grid gap-6 sm:grid-cols-2">
                    <SummaryItem
                        icon={<Layers size={18} />}
                        label="Interview Type"
                        value={interview.type.name}
                    />
                    <SummaryItem
                        icon={<Clock3 size={18} />}
                        label="Difficulty"
                        value={interview.difficulty.name}
                    />
                    <SummaryItem
                        icon={<FileQuestion size={18} />}
                        label="Questions"
                        value={String(interview.total_questions)}
                    />
                    <SummaryItem
                        icon={<Calendar size={18} />}
                        label="Created"
                        value={new Date(
                            interview.created_at
                        ).toLocaleDateString()}
                    />
                </div>
            </CardBody>
        </Card>
    );
}

interface SummaryItemProps {
    icon: React.ReactNode;
    label: string;
    value: string;
}

function SummaryItem({
    icon,
    label,
    value,
}: SummaryItemProps) {
    return (
        <div className="flex items-center gap-3">
            <div className="rounded-lg bg-violet-100 p-2 text-violet-600">
                {icon}
            </div>
            <div>
                <p className="text-sm text-slate-500">
                    {label}
                </p>
                <p className="font-semibold text-slate-900">
                    {value}
                </p>
            </div>
        </div>
    );
}