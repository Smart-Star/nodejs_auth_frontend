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
import Avatar from "boring-avatars";
import { Edit } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useTransition } from "react";
import { UserJwtPayload } from "@/types/user.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Separator } from "@/components/ui/separator";
import { userSchema } from "@/validation/user.schema";
import { SubmitButton } from "../../auth/submit-button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type Props = {
  user: UserJwtPayload | null;
};

// {user!.role}

export function EditProfile({ user }: Props) {
  const [isPending, startTransition] = useTransition();
  const [isProfileEdit, setIsProfileEdit] = useState(false);

  const form = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      email: "",
    },
  });

  const handleEditProfile = () => {
    setIsProfileEdit(true);
  };

  function onSubmit(data: z.infer<typeof userSchema>) {}

  return (
    <Card className='p-10'>
      <CardHeader className='p-0 flex items-center justify-between'>
        hhh
      </CardHeader>

      <Separator className='my-6' />

      <CardContent className='p-0 text-base'>
        <form
          className='space-y-6 grid grid-cols-2 gap-8'
          onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <Controller
              name='email'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor='email'>Email</FieldLabel>
                  <Input
                    {...field}
                    id='email'
                    type='input'
                    aria-invalid={fieldState.invalid}
                    placeholder='Enter email'
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {isProfileEdit && (
              <Field>
                <SubmitButton
                  isPending={isPending}
                  buttonText='Create Account'
                  loadingText='Creating account...'
                />
              </Field>
            )}
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
