"use client";

import { Edit } from "lucide-react";
import Avatar from "boring-avatars";
import { Button } from "@/components/ui/button";
import { UserJwtPayload } from "@/types/user.types";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type Props = {
  user: UserJwtPayload | null;
};

// {user!.role}

export function ProfileOverview({ user }: Props) {
  return (
    <Card className='p-10'>
      <CardHeader className='p-0 flex items-center justify-between'>
        <div className='flex items-center gap-6'>
          <Avatar
            className='border-2 border-accent rounded-full'
            square
            size={120}
            name={user!.userId} // Uses the userId to generate the gradient
            variant='marble' // marble, beam, pixel, sunset, ring, bauhaus
          />

          <div className='flex flex-col overflow-hidden'>
            <span className='font-semibold text-xl'>John Wayne</span>
            <span className='font-normal text-foreground/70 text-md'>
              johnwayne@gmail.com
            </span>
            <span className='mt-3 bg-muted/50 dark:bg-muted/60 w-fit rounded-lg px-3 py-1 text-xs'>
              Administrative Staff
            </span>
          </div>
        </div>

        <Button>
          <Edit />
          Change Photo
        </Button>
      </CardHeader>

      <Separator className='my-6' />

      <CardContent className='p-0 grid grid-cols-2 gap-8 text-base max-w-6xl'>
        <div className='space-y-6'>
          <div>
            <h3 className='font-bold'>Full Name</h3>
            <p className='text-foreground/70'>John Wayne</p>
          </div>

          <div>
            <h3 className='font-bold'>Phone Number</h3>
            <p className='text-foreground/70'>+123 456 7890</p>
          </div>

          <div>
            <h3 className='font-bold'>Job Title</h3>
            <p className='text-foreground/70'>Administrative Staff</p>
          </div>

          <div>
            <h3 className='font-bold'>Bio</h3>
            <p className='text-foreground/70'>A gammer boy with PS-5</p>
          </div>
        </div>

        <div className='space-y-6'>
          <div>
            <h3 className='font-bold'>Email Address</h3>
            <p className='text-foreground/70'>johnwayne@gmail.com</p>
          </div>

          <div>
            <h3 className='font-bold'>Country</h3>
            <p className='text-foreground/70'>United Kingdom</p>
          </div>

          <div>
            <h3 className='font-bold'>Company Name</h3>
            <p className='text-foreground/70'>Smart Star Inc.</p>
          </div>

          <div>
            <h3 className='font-bold'>Date Joined</h3>
            <p className='text-foreground/70'>25th September, 2026</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
