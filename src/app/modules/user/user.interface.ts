import { Types } from "mongoose";

export enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
}

export enum IsActive {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  BLOCKED = "BLOCKED",
}

export interface IAuthProvider {
  provider: "google" | "credentials";
  providerId: string;
}

export interface IUser {
  _id: Types.ObjectId;
  name: String;
  email: string;
  password: string;
  profileImage: String;
  bio: String;
  travelInterests: [String];
  visitedCountries: [String];
  currentLocation: String;
  gender: String;
  age: Number;
  socialLinks: Object;
  bookings: Types.ObjectId[];

  role: Role;
  status: IsActive;

  isVerified: boolean;
  isDeleted: boolean;

  auths: IAuthProvider[];

  createdAt?: Date;
  updatedAt?: Date;

  comparePassword?(password: string): Promise<boolean>;
  generateJWT?(): string;
}
