/**
 * src/app/features/profile/pages/ProfilePage.tsx
 */

import { useProfile } from "../hooks/useProfile";

import ProfileCard from "../components/ProfileCard";
import ProfileStats from "../components/ProfileStats";
import CareerCard from "../components/CareerCard";
import SocialLinksCard from "../components/SocialLinksCard";
import LoadingSpinner from "@/app/shared/components/LoadingSpinner";


export default function ProfilePage() {
    const {
        data: profile,
        isLoading,
    } = useProfile();

    if (isLoading) {
        return (
            <LoadingSpinner />
        );
    }

    if (!profile) {
        return (
            <div>
                Profile not found
            </div>
        );
    }

    return (
        <div className="space-y-6">

            <ProfileCard
                profile={profile}
            />

            <ProfileStats />

            <CareerCard
                profile={profile}
            />

            <SocialLinksCard
                profile={profile}
            />

        </div>
    );
}
