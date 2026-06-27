/**
 * src/app/features/resume-analysis/components/AnalysisListCard.tsx
 */
import { CheckCircle, AlertTriangle, Lightbulb } from "lucide-react";

interface Props {
    title: string;
    items: string[];
    type: "strength" | "weakness" | "recommendation";
}

export default function AnalysisListCard({
    title,
    items,
    type,
}: Props) {

    const styles = {
        strength: {
            card: "border-green-200 bg-green-50",
            titleIcon: (
                <CheckCircle
                    size={22}
                    className="text-green-600"
                />
            ),
        },

        weakness: {
            card: "border-red-200 bg-red-50",
            titleIcon: (
                <AlertTriangle
                    size={22}
                    className="text-red-600"
                />
            ),
        },

        recommendation: {
            card: "border-blue-200 bg-blue-50",
            titleIcon: (
                <Lightbulb
                    size={22}
                    className="text-blue-600"
                />
            ),
        },
    };

    const style = styles[type];
    
    if (!items.length) {
        return null;
    }

    return (
        <div className={`rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:shadow-md ${style.card}`}>
            <div className="mb-5 flex items-center gap-3">
                {style.titleIcon}

                <h2 className="text-lg font-semibold">
                
                {title} ({items.length})
                </h2>

            </div>
            

            <ul className="space-y-4">

                {items.map((item, index) => (
                    <li
                        key={index}
                        className="flex items-start gap-3"
                    >

                        <span
                            className={`mt-2 h-2.5 w-2.5 flex-shrink-0 rounded-full ${
                                type === "strength"
                                    ? "bg-green-500"
                                    : type === "weakness"
                                    ? "bg-red-500"
                                    : "bg-blue-500"
                            }`}
                        />

                        <span
                            className={`text-sm leading-6 ${
                                type === "weakness"
                                    ? "text-red-800"
                                    : "text-gray-700"
                            }`}
                        >
                            {item}
                        </span>

                    </li>
                ))}
            </ul>

        </div>
    );
}