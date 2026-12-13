"use client";

import {
  Control,
  FieldPath,
  Controller,
  FieldValues,
  ControllerFieldState,
  ControllerRenderProps,
} from "react-hook-form";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui//select";

import { ReactNode } from "react";
import "react-phone-number-input/style.css";
import { Input } from "@/components/ui/input";
import { FormFieldType } from "@/types/user.types";
import PhoneInput from "react-phone-number-input";
import { Textarea } from "@/components/ui//textarea";
import type { Value as E164Number } from "react-phone-number-input";

type CustomFormProps<T extends FieldValues> = {
  control: Control<T>;
  type: FormFieldType;
  id: FieldPath<T>;
  title: string;
  placeholder: string;
  children?: ReactNode;
};

type RenderFieldProps<T extends FieldValues> = {
  formProps: CustomFormProps<T>;
  fieldState: ControllerFieldState;
  field: ControllerRenderProps<T, FieldPath<T>>;
};

const RenderFormField = <T extends FieldValues>({
  field,
  formProps,
  fieldState,
}: RenderFieldProps<T>) => {
  const { type, placeholder, id, children } = formProps;

  switch (type) {
    case FormFieldType.INPUT:
      return (
        <div>
          <Input
            {...field}
            id={id}
            name={id}
            aria-invalid={fieldState.invalid}
            placeholder={placeholder}
          />
        </div>
      );

    case FormFieldType.PHONE_INPUT:
      return (
        <PhoneInput
          defaultCountry='US'
          placeholder={placeholder}
          international
          withCountryCallingCode
          value={field.value as E164Number | undefined}
          onChange={field.onChange}
          aria-invalid={fieldState.invalid}
          className='phone-input'
          numberInputProps={{
            className: "number-input pl-2",
          }}
        />
      );

    case FormFieldType.TEXTAREA:
      return (
        <Textarea
          {...field}
          id={id}
          name={id}
          aria-invalid={fieldState.invalid}
          placeholder={placeholder}
          className='h-32 resize-none'
        />
      );

    case FormFieldType.SELECT:
      return (
        <Select onValueChange={field.onChange} defaultValue={field.value}>
          <SelectTrigger className='shad-select-trigger'>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent className='shad-select-content'>
            <SelectGroup>{children}</SelectGroup>
          </SelectContent>
        </Select>
      );

    default:
      break;
  }
};

export function CustomFormField<T extends FieldValues>(
  formProps: CustomFormProps<T>,
) {
  const { id, control, title } = formProps;

  return (
    <FieldGroup>
      <Controller
        name={id}
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={id}>{title}</FieldLabel>

            <RenderFormField
              field={field}
              fieldState={fieldState}
              formProps={formProps}
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </FieldGroup>
  );
}

/* 

<CustomFormField
  {...getFormField("primaryPhysician")!}
  control={form.control}
  renderValue={(value) => {
    const doctor = doctors.find((d) => d.name === value);
    if (!doctor) return <span>Select a physician</span>;

    return (
      <div className='flex items-center gap-2'>
        <Image
          src={doctor.image}
          height={24}
          width={24}
          alt={doctor.name}
          className='rounded-full border border-dark-500'
        />
        <p>{doctor.name}</p>
      </div>
    );
}}>

*/
