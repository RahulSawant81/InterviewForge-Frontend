import { ReactNode } from "react";

interface CardHeaderProps {
    title: string;
    description?: string;
    icon?: ReactNode;
    action?: ReactNode;
}

export default function CardHeader({
    title,
    description,
    icon,
    action,
}: CardHeaderProps) {
    return (
        <div className="flex items-start justify-between border-b p-6">

            <div className="flex items-start gap-4">

                {icon && (
                    <div className="rounded-xl bg-violet-100 p-3 text-violet-600">
                        {icon}
                    </div>
                )}

                <div>

                    <h2 className="text-2xl font-bold">
                        {title}
                    </h2>

                    {description && (
                        <p className="mt-1 text-sm text-gray-500">
                            {description}
                        </p>
                    )}

                </div>

            </div>

            {action}

        </div>
    );
}