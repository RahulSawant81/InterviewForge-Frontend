/**
 * src/app/features/profile/components/ProfileStats.tsx
 */

export default function ProfileStats() {
    return (
        <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <h2 className="text-4xl font-bold">
                    2
                </h2>

                <p className="text-gray-500">
                    Resumes
                </p>
            </div>

            <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <h2 className="text-4xl font-bold">
                    12
                </h2>

                <p className="text-gray-500">
                    Interviews
                </p>
            </div>

            <div className="rounded-xl border bg-white p-6 text-center shadow-sm">
                <h2 className="text-4xl font-bold">
                    8
                </h2>

                <p className="text-gray-500">
                    Reports
                </p>
            </div>

        </div>
    );

}
