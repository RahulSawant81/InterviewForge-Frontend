/**
 * InterviewTechnologyCard.tsx
 */

import { Cpu } from "lucide-react";

import Badge from "@/app/shared/components/Badge";
import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";

import { Interview } from "../../types/interview";

interface Props {
    interview: Interview;
}

export default function InterviewTechnologyCard({
    interview,
}: Props) {
    return (
        <Card>
            <CardHeader
                title="Technologies"
                description="Skills covered in this interview."
                icon={<Cpu size={20} />}
            />
            <CardBody>
                {interview.technologies.length ? (
                    <div className="flex flex-wrap gap-2">
                        {interview.technologies.map(
                            (technology) => (
                                <Badge
                                    key={technology}
                                    variant="secondary"
                                >
                                    {technology}
                                </Badge>
                            )
                        )}
                    </div>
                ) : (
                    <p className="text-sm text-slate-500">
                        No technologies selected.
                    </p>
                )}
            </CardBody>
        </Card>
    );
}