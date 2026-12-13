"use client";

import { useMutation } from "@tanstack/react-query";
import { UpdateUserProfilePayload } from "@/types/user.types";
import { updateUserProfileDataAction } from "@/actions/user.actions";

export function useUpdateUserProfileData() {
  return useMutation({
    mutationFn: async (formData: UpdateUserProfilePayload) => {
      const response = await updateUserProfileDataAction(formData);
      if (!response.success)
        throw new Error(response.message ?? "Unable to update profile.");

      return response;
    },
  });
}
