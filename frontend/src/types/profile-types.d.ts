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
  id?: number;
  username: string;
  email: string;
  googleId?: string | null;
  isVerified?: boolean | number;
  profilePicture?: string | null;
  createdAt?: string;
  updatedAt?: string;
  otp?: string | null;
  otpExpiry?: string | null;
  password?: string;
  profile?: UserProfile;
  selectedCoach?: string;
}
