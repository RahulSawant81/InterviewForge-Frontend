export interface Profile {
    id: number;
    profile_image: string | null;
    profile_image_url: string | null;

    country_id: number | null;
    country: string | null;

    state_id: number | null;
    state: string | null;

    city_id: number | null;
    city: string | null;

    headline: string;
    experience_years: string;

    current_company: string;
    current_ctc: string;
    expected_ctc: string;

    linkedin_url: string;
    github_url: string;
    portfolio_url: string;

    bio: string;
}

export interface UpdateProfileRequest {
    headline: string;
    experience_years: string;
    current_company: string;
    current_ctc: string;
    expected_ctc: string;
    linkedin_url: string;
    github_url: string;
    portfolio_url: string;
    bio: string;
}
