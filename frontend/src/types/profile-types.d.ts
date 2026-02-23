// Types for user profile data

export interface UserProfile {
  country?: string;
  ageRange?: string;
  coachingProfile?: string;
  skillTier?: string;
  handicapIndex?: string;
  hasHandicap?: string;
  physicalComfort?: string[];
}

export interface UserData {
  username: string;
  email: string;
  profile?: UserProfile;
  selectedCoach?: string;
}
