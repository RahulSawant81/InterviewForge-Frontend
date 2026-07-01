/**
 * src/app/features/interview/components/session/AnswerEditor.tsx
 */

import Card from "@/app/shared/components/Card";
import CardBody from "@/app/shared/components/CardBody";
import CardHeader from "@/app/shared/components/CardHeader";

interface Props {
    value: string;
    onChange: (value: string) => void;
}

export default function AnswerEditor({
    value,
    onChange,
}: Props) {
    return (
        <Card>
            <CardHeader
                title="Your Answer"
                description="Write your answer as if you're speaking in a real interview."
            />

            <CardBody>

                <textarea
                    value={value}
                    onChange={(event) =>
                        onChange(event.target.value)
                    }
                    rows={10}
                    placeholder="Type your answer here..."
                    className="w-full rounded-xl border border-slate-300 p-4 text-slate-700 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-200"
                />

            </CardBody>
        </Card>
    );
}