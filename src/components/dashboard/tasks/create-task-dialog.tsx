"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import * as z from "zod";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateTask } from "@/hooks/use-tasks";
import { SubmitButton } from "../../auth/submit-button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { taskSchema } from "@/validation/tasks.schema";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";

type Props = {
  setOpenCreateTaskDialog: (openCreateTaskDialog: boolean) => void;
};

export function CreateTaskDialog({ setOpenCreateTaskDialog }: Props) {
  const createTaskMutation = useCreateTask();

  const form = useForm<z.infer<typeof taskSchema>>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
    },
  });

  function onSubmit(data: z.infer<typeof taskSchema>) {
    const normalizeTitle = data.title.trim();

    createTaskMutation.mutate(
      { taskTitle: normalizeTitle },
      {
        onSuccess: (result) => {
          setOpenCreateTaskDialog(false);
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
      },
    );
  }

  return (
    <Dialog open onOpenChange={setOpenCreateTaskDialog}>
      <DialogContent className='sm:max-w-sm'>
        <form className='space-y-6' onSubmit={form.handleSubmit(onSubmit)}>
          <DialogHeader>
            <DialogTitle>Create a task</DialogTitle>
          </DialogHeader>
          <FieldGroup>
            <Controller
              name='title'
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <Input
                    {...field}
                    id='title'
                    name='title'
                    aria-invalid={fieldState.invalid}
                    placeholder='Enter task title'
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <DialogFooter>
            <DialogClose
              render={
                <Button
                  type='button'
                  className='w-fit'
                  onClick={() => setOpenCreateTaskDialog(false)}
                  variant='outline'>
                  Cancel
                </Button>
              }
            />
            <SubmitButton
              isPending={createTaskMutation.isPending}
              buttonText='Create'
              loadingText='Creating...'
              className='w-fit'
            />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
