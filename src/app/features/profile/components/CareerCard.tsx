/**
 * src/app/features/profile/components/CareerCard.tsx
 */

import type { Profile } from "../types/profile";

interface Props {
    profile: Profile;
}

export default function CareerCard({ profile }: Props) {
    return (
        <div className="rounded-xl border bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
                Career Information
            </h2>

            <div className="grid gap-4 md:grid-cols-2">

                <div>
                    <p className="text-sm text-gray-500">
                        Experience
                    </p>

                    <p className="font-medium">
                        {profile.experience_years} Years
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Current Company
                    </p>

                    <p className="font-medium">
                        {profile.current_company}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Current CTC
                    </p>

                    <p className="font-medium">
                        ₹ {profile.current_ctc} LPA
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Expected CTC
                    </p>

                    <p className="font-medium">
                        ₹ {profile.expected_ctc} LPA
                    </p>
                </div>

            </div>

        </div>
    );
}
