import { z } from "zod";

export const userSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export type UserProfile = {
  id: string;
  email: string;
  role: string;
  google_id?: string | null;
  created_at?: Date;
  updated_at?: Date;
};
