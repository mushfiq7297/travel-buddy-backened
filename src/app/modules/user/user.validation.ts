import z from "zod";
import { IsActive, Role } from "./user.interface";

export const createUserZodSchema = z.object({
  name: z.string().min(2).max(50),

  email: z.string().email().max(100),

  password: z
    .string()
    .min(8)
    .regex(/^(?=.*[A-Z])/)
    .regex(/^(?=.*[!@#$%^&*])/)
    .regex(/^(?=.*\d)/),

  gender: z.enum(["male", "female", "other"]).optional(),

  profileImage: z.string().url().optional(),

  bio: z.string().max(300).optional(),

  travelInterests: z.array(z.string()).optional(),

  visitedCountries: z.array(z.string()).optional(),

  currentLocation: z.string().max(100).optional(),

  role: z.enum(["user", "admin"]).optional(),

  isVerified: z.boolean().optional(),
  isDeleted: z.boolean().optional(),

  auths: z
    .array(
      z.object({
        provider: z.string(),
        providerId: z.string(),
      })
    )
    .optional(),
});


export const updateUserZodSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters long.")
    .max(50, "Name cannot exceed 50 characters.")
    .optional(),

  bio: z
    .string()
    .max(300, "Bio cannot exceed 300 characters.")
    .optional(),

  profileImage: z
    .string()
    .url("Profile image must be a valid URL.")
    .optional(),

  travelInterests: z
    .array(z.string())
    .optional(),

  visitedCountries: z
    .array(z.string())
    .optional(),

  currentLocation: z
    .string()
    .optional(),

  gender: z
    .enum(["male", "female", "other"])
    .optional(),

  age: z
    .number()
    .min(1, "Age must be valid.")
    .max(100, "Age cannot exceed 100.")
    .optional(),

  socialLinks: z
    .object({
      facebook: z.string().url().optional(),
      instagram: z.string().url().optional(),
      twitter: z.string().url().optional(),
    })
    .optional(),

  // ADMIN ONLY FIELDS
  role: z.enum(Object.values(Role) as [string]).optional(),

  isActive: z.enum(Object.values(IsActive) as [string]).optional(),

  isDeleted: z.boolean().optional(),

  isVerified: z.boolean().optional(),
});

