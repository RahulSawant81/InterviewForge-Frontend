/**
 * src/app/features/interview/components/session/SessionNavigation.tsx
 */

import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
} from "lucide-react";

import Button from "@/app/shared/components/Button";

interface Props {
    current: number;
    total: number;
    onPrevious: () => void;
    onNext: () => void;
    onSubmit: () => void;
    isLoading?: boolean;
}

export default function SessionNavigation({
    current,
    total,
    onPrevious,
    onNext,
    onSubmit,
    isLoading = false
}: Props) {

    const isFirstQuestion = current === 1;
    const isLastQuestion = current === total;

    return (

        <div className="flex items-center justify-between">

            <Button
                variant="outline"
                disabled={isFirstQuestion || isLoading}
                onClick={onPrevious}
            >
                <ArrowLeft size={18} />
                Previous
            </Button>

            {isLastQuestion ? (

                <Button
                    variant="primary"
                    disabled={isLoading}
                    onClick={onSubmit}
                >
                    <CheckCircle size={18} />
                    {isLoading ? "Submitting..." : "Submit Interview"}
                </Button>

            ) : (

                <Button
                    variant="primary"
                    disabled={isLoading}
                    onClick={onNext}
                >
                    {isLoading ? "Saving..." : "Next"}
                    <ArrowRight size={18} />
                </Button>
            )}

        </div>

    );

}