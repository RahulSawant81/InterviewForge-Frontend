/**
 * src/app/features/profile/utils/profileCompletion.ts
 */

/**
 * src/app/features/profile/utils/profileCompletion.ts
 */

interface ProfileCompletionData {
    headline?: string | null;
    experience_years?: string | null;
    current_company?: string | null;
    current_ctc?: string | null;
    expected_ctc?: string | null;
    linkedin_url?: string | null;
    github_url?: string | null;
    portfolio_url?: string | null;
    bio?: string | null;
}

export function calculateProfileCompletion(
    profile: ProfileCompletionData | null
): number {

    if (!profile) {
        return 0;
    }

    let score = 0;

    if (profile.headline) score += 10;
    if (profile.experience_years) score += 10;
    if (profile.current_company) score += 10;
    if (profile.current_ctc) score += 10;
    if (profile.expected_ctc) score += 10;
    if (profile.linkedin_url) score += 10;
    if (profile.github_url) score += 10;
    if (profile.portfolio_url) score += 10;
    if (profile.bio) score += 20;

    return score;
}