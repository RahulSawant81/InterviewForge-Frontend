/**
 * src/app/shared/components/ErrorMessage.tsx
 */
interface Props {
    message?: string;
}

export default function ErrorMessage({
    message,
}: Props) {

    if (!message) {
        return null;
    }

    return (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-600">
            {message}
        </div>
    );
}