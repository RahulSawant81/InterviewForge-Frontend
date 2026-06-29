interface ProfileSetupData {
    headline?: string | null;
    experience_years?: string | null;
    current_company?: string | null;
    bio?: string | null;
}

export function isProfileIncomplete(
    profile: ProfileSetupData | null | undefined
): boolean {
    if (!profile) {
        return true;
    }

    return [
        profile.headline,
        profile.experience_years,
        profile.current_company,
        profile.bio,
    ].some((field) => !field?.trim());
}
