"use server";

import { revalidatePath } from "next/cache";
import { getAccessToken } from "@/lib/session";
import { clientEnv } from "@/config/client-env";
import { UpdateUserProfilePayload, UserProfileType } from "@/types/user.types";

type ApiResponse<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

export async function getUserProfileDataAction() {
  const token = await getAccessToken();

  try {
    const response = await fetch(`${clientEnv.apiUrl}/user`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });

    const result = (await response.json()) as ApiResponse<{
      userProfileData: UserProfileType;
    }>;

    if (!response.ok || !result.success || !result.data?.userProfileData)
      return {
        success: false,
        message: result.message ?? "Unable to get profile data.",
      };

    return {
      success: true,
      message: result.message,
      data: result.data?.userProfileData,
    };
  } catch {
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

export async function updateUserProfileDataAction(
  formData: UpdateUserProfilePayload,
) {
  const token = await getAccessToken();

  try {
    const response = await fetch(`${clientEnv.apiUrl}/user`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(formData),
      credentials: "include",
    });

    const result = (await response.json()) as ApiResponse<{
      userProfileData: UserProfileType;
    }>;

    if (!response.ok || !result.success)
      return {
        success: false,
        message: result.message ?? "Unable to update profile data.",
      };

    revalidatePath("/settings");
    revalidatePath("/settings/edit-profile");

    return {
      success: true,
      message: result.message,
    };
  } catch {
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
