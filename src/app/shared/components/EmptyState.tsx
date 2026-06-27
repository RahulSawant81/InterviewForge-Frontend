interface Props {
    title: string;
    description: string;
}

export default function EmptyState({
    title,
    description,
}: Props) {

    return (
        <div className="rounded-xl border bg-white p-10 text-center shadow-sm">

            <h2 className="text-2xl font-semibold">
                {title}
            </h2>

            <p className="mt-2 text-gray-500">
                {description}
            </p>

        </div>
    );
}