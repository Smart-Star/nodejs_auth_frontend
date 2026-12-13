import { z } from "zod";
import { updateUserProfileSchema } from "@/validation/user.schema";

export enum FormFieldType {
  INPUT = "input",
  TEXTAREA = "textarea",
  PHONE_INPUT = "phoneInput",
  SELECT = "select",
}

export interface User {
  id: string;
  email: string;
  role: string;
  google_id?: string | null;
  created_at?: Date;
  updated_at?: Date;
}

export interface UserJwtPayload {
  userId: string;
  email: string;
  role: "ADMIN" | "USER";
}

export interface UserProfileType {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  job_title: string;
  about: string;
  gender: "Male" | "Female" | "Other";
  country: string;
  city_state: string;
  avatar_url: string;
  created_at: string;
}

export type UpdateUserProfilePayload = z.infer<typeof updateUserProfileSchema>;

export interface UpdateUserProfileFormType {
  id: keyof typeof updateUserProfileSchema.shape;
  title: string;
  type: FormFieldType;
  placeholder: string;
}
