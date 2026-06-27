/**
 * src/app/features/profile/components/SocialLinksCard.tsx
 */

import type { Profile } from "../types/profile";

interface Props {
    profile: Profile;
}

export default function SocialLinksCard({ profile }: Props) {
    return (
        <div className="rounded-xl border bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-semibold">
                Social Links
            </h2>

            <div className="space-y-4">

                <div>
                    <p className="text-sm text-gray-500">
                        LinkedIn
                    </p>

                    <p className="break-all text-blue-600">
                        {profile.linkedin_url}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        GitHub
                    </p>

                    <p className="break-all text-blue-600">
                        {profile.github_url}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Portfolio
                    </p>

                    <p className="break-all text-blue-600">
                        {profile.portfolio_url}
                    </p>
                </div>

            </div>

        </div>
    );
}
