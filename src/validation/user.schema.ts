import { z } from "zod";

export const userSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export const updateUserProfileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name cannot be empty")
    .max(100)
    .optional(),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name cannot be empty")
    .max(100)
    .optional(),
  phone: z
    .string()
    .trim()
    .min(7, "Phone number is too short")
    .max(30)
    .optional(),
  jobTitle: z.string().trim().max(120).optional(),
  about: z.string().trim().max(1000).optional(),
  gender: z
    .enum(["Male", "Female", "Other"], {
      message: "Gender must be Male, Female, or Other",
    })
    .optional(),
  country: z.string().trim().max(100).optional(),
  cityState: z.string().trim().max(120).optional(),
});
