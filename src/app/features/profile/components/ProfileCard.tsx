/**
 * src/app/features/profile/components/ProfileCard.tsx
 */

import type { Profile } from "../types/profile";


interface Props {
    profile: Profile;
}

export default function ProfileCard({profile}: Props) {
    return (
        <div className="rounded-xl border bg-white p-6 shadow-sm">

            <div className="flex items-center gap-6">

                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-green-500 text-2xl font-bold">
                    RS
                </div>

                <div>
                    <h1 className="text-3xl font-bold">
                        Rahul Sawant
                    </h1>

                    <p className="text-lg text-gray-600">
                        {profile.headline}
                    </p>

                    <p className="text-gray-500">
                        {profile.current_company}
                    </p>

                    <button className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-white">
                        View & Update Profile
                    </button>
                </div>

            </div>

        </div>
    );

}
