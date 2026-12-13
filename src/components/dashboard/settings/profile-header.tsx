import Image from "next/image";
import Avatar from "boring-avatars";
import { ChangeEvent } from "react";
import { Edit2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserProfileType } from "@/types/user.types";
import { MAX_PROFILE_PICTURE_FILE_SIZE } from "@/components/constants/settings.constants";

type Props = {
  user: UserProfileType;
};

export function ProfileHeader({ user }: Props) {
  const fullName = [user.first_name, user.last_name].filter(Boolean).join(" ");

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // allows selecting the exact same file again
    e.target.value = "";

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "Invalid file type",
        description: "Please select a valid image file.",
      });
      return;
    }

    if (file.size > MAX_PROFILE_PICTURE_FILE_SIZE) {
      toast.add({
        title: "File size exceeded",
        description: "Profile picture must not exceed 5MB.",
      });
      return;
    }

    // Proceed with image upload
  };

  return (
    <div className='flex items-center justify-between'>
      <div className='flex items-center gap-6'>
        <div className='relative'>
          {user.avatar_url ? (
            <Image
              src={user.avatar_url}
              alt={fullName}
              height={200}
              width={200}
              className='size-[120px] border-2 border-accent rounded-full object-cover'
            />
          ) : (
            <Avatar
              square
              size={120}
              name={user!.email}
              variant='marble'
              className='border-2 border-accent rounded-full'
            />
          )}

          <div className='absolute right-0 bottom-0 z-9999'>
            <Button size='icon' className='rounded-full border-2 border-card'>
              <Edit2 className='absolute z-20 size-full p-2.5 rounded-full' />
              <Input
                id='profile-picture'
                name='profile-picture'
                type='file'
                accept='image/*'
                onChange={handleFileChange}
                className='size-full opacity-0'
              />
            </Button>
          </div>
        </div>

        <div className='flex flex-col overflow-hidden'>
          <span className='font-semibold text-xl'>{fullName || "User"}</span>
          <span className='font-normal text-foreground/70 text-md'>
            {user.email}
          </span>

          {user.job_title && (
            <span className='mt-3 bg-muted/50 dark:bg-muted/60 w-fit rounded-lg px-3 py-1 text-xs'>
              {user.job_title}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
