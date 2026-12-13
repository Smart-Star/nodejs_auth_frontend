import { FormFieldType, UpdateUserProfileFormType } from "@/types/user.types";

export const MAX_PROFILE_PICTURE_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export const settings_nav_links = [
  { label: "Overview", href: "/settings" },
  { label: "Edit Profile", href: "/settings/edit-profile" },
  { label: "Change Password", href: "/settings/change-password" },
];

export const gender_options: Array<string> = [
  "Male",
  "Female",
  "Other",
] as const;

export const update_user_profile_form_control: UpdateUserProfileFormType[] = [
  {
    id: "firstName",
    title: "First Name",
    type: FormFieldType.INPUT,
    placeholder: "Enter first name",
  },
  {
    id: "lastName",
    title: "Last Name",
    type: FormFieldType.INPUT,
    placeholder: "Enter last name",
  },
  {
    id: "phone",
    title: "Phone Number",
    type: FormFieldType.PHONE_INPUT,
    placeholder: "Enter phone number",
  },
  {
    id: "jobTitle",
    title: "Job Title",
    type: FormFieldType.INPUT,
    placeholder: "Enter job title",
  },
  {
    id: "gender",
    title: "Gender",
    type: FormFieldType.SELECT,
    placeholder: "Select a gender",
  },
  {
    id: "country",
    title: "Country",
    type: FormFieldType.INPUT,
    placeholder: "Enter country or residence",
  },
  {
    id: "cityState",
    title: "City / State",
    type: FormFieldType.INPUT,
    placeholder: "Enter your city and/or state",
  },
  {
    id: "about",
    title: "About Me",
    type: FormFieldType.TEXTAREA,
    placeholder: "Enter description",
  },
];
