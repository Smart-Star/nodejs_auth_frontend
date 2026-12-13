"use client";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldDescription,
} from "@/components/ui/field";

import * as z from "zod";
import { useTransition } from "react";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { UserProfileType } from "@/types/user.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Separator } from "@/components/ui/separator";
import { SubmitButton } from "../../auth/submit-button";
import { updateUserProfileSchema } from "@/validation/user.schema";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { update_user_profile_form_control } from "@/components/constants/settings.constants";

type Props = {
  user: UserProfileType;
};

export function EditProfile({ user }: Props) {
  const [isPending, startTransition] = useTransition();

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

  const handleEditProfile = () => {
    //
  };

  function onSubmit(data: z.infer<typeof updateUserProfileSchema>) {}

  return (
    <div className='max-w-4x space-y-8 max-w-6x'>
      <h3 className='text-lg font-semibold text-foreground'>
        Personal Details
      </h3>

      <Separator className='my-6' />

      <form className='space-y-6' onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
          <div className='grid grid-cols-2 gap-x-12 gap-y-6'>
            {update_user_profile_form_control.map((formControl) => (
              <Controller
                key={formControl.id}
                name={formControl.id}
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={formControl.id}>
                      {formControl.title}
                    </FieldLabel>
                    <Input
                      {...field}
                      id={formControl.id}
                      type={formControl.type}
                      aria-invalid={fieldState.invalid}
                      placeholder={formControl.placeholder}
                      className='max-w-md'
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            ))}
          </div>

          <Field>
            <SubmitButton
              isPending={isPending}
              buttonText='Save'
              loadingText='Saving...'
            />
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
