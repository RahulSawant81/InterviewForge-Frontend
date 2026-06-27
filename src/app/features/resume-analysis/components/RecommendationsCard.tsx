interface Props {
    title: string;
    items: string[];
}

export default function RecommendationsCard({
    title,
    items,
}: Props) {
    return (
        <div className="rounded-2xl border bg-white p-6 shadow-sm">

            <h2 className="mb-4 text-lg font-semibold">
                {title}
            </h2>

            <ul className="space-y-3">

                {items.map((item) => (
                    <li key={item}>
                        • {item}
                    </li>
                ))}

            </ul>

        </div>
    );
}