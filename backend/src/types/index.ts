export interface IUser {
  id: number;
  username: string;
  email: string;
  password: string;
  phone: string;
  role: 'customer' | 'admin' | 'support' | 'collector';
  isVerified: boolean;
  otp?: string;
  otpExpiry?: Date;
  createdAt: Date;
  updatedAt: Date;
}
