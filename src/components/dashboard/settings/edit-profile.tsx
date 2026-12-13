"use client";

import {
  gender_options,
  update_user_profile_form_control,
} from "@/components/constants/settings.constants";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { toast } from "@/components/ui/toast";
import { SelectItem } from "@/components/ui/select";
import { UserProfileType } from "@/types/user.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Separator } from "@/components/ui/separator";
import { SubmitButton } from "../../auth/submit-button";
import { Field, FieldGroup } from "@/components/ui/field";
import { useUpdateUserProfileData } from "@/hooks/use-user";
import { updateUserProfileSchema } from "@/validation/user.schema";
import { CustomFormField } from "@/components/web/custom-form-field";

type Props = {
  user: UserProfileType;
};

export function EditProfile({ user }: Props) {
  const updateUserProfileMutation = useUpdateUserProfileData();

  const form = useForm<z.infer<typeof updateUserProfileSchema>>({
    resolver: zodResolver(updateUserProfileSchema),
    defaultValues: {
      firstName: user.first_name,
      lastName: user.last_name,
      phone: user.phone,
      jobTitle: user.job_title,
      about: user.about,
      gender: user.gender,
      country: user.country,
      cityState: user.city_state,
    },
  });

  function onSubmit(data: z.infer<typeof updateUserProfileSchema>) {
    updateUserProfileMutation.mutate(data, {
      onSuccess: (result) => {
        toast.add({
          type: "success",
          description: result.message,
        });
      },
      onError: (error) => {
        toast.add({
          type: "error",
          description: error.message,
        });
      },
    });
  }

  return (
    <div>
      <h3 className='text-lg font-semibold text-foreground'>
        Update Your Personal Information
      </h3>

      <Separator className='mt-6 mb-16' />

      <form className='space-y-6' onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup className='grid grid-cols-2 gap-x-16'>
          <div className='space-y-6'>
            {update_user_profile_form_control.slice(0, 5).map((item) => (
              <CustomFormField key={item.id} {...item} control={form.control}>
                {item.id === "gender" &&
                  gender_options.map((gender) => (
                    <SelectItem key={gender} value={gender}>
                      {gender}
                    </SelectItem>
                  ))}
              </CustomFormField>
            ))}
          </div>
          <div className='flex flex-col space-y-6'>
            {update_user_profile_form_control.slice(5).map((item) => (
              <CustomFormField key={item.id} {...item} control={form.control} />
            ))}

            <Field className='mt-auto'>
              <SubmitButton
                className='h-10'
                isPending={updateUserProfileMutation.isPending}
                buttonText='Save'
                loadingText='Saving...'
              />
            </Field>
          </div>
        </FieldGroup>
      </form>
    </div>
  );
}
