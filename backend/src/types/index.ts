export interface IUser {
  id: number;
  username: string;
  email: string;
  password: string;
  profile: {
    hasHandicap: string;
    handicapIndex?: number | null;
    country: string;
    ageRange: string;
    physicalComfort: string;
    skillTier: string;
    coachingProfile: string;
  };
  selectedCoach?: string;
  profilePicture?: string;
  role: "customer" | "admin" | "support" | "collector";
  isVerified: boolean;
  otp?: string;
  otpExpiry?: Date;
  createdAt: Date;
  updatedAt: Date;
}
