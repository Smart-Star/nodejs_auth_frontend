"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { SubmitButton } from "../../auth/submit-button";
import { useDeleteTask } from "@/hooks/use-tasks";

type Props = {
  taskId: string;
  setOpenDeleteTaskDialog: (openDeleteTaskDialog: boolean) => void;
};

export function DeleteTaskDialog({ taskId, setOpenDeleteTaskDialog }: Props) {
  const deleteTaskMutation = useDeleteTask();

  function onSubmit() {
    deleteTaskMutation.mutate(
      { taskId },
      {
        onSuccess: (result) => {
          setOpenDeleteTaskDialog(false);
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
    <Dialog open onOpenChange={setOpenDeleteTaskDialog}>
      <DialogContent className='sm:max-w-sm'>
        <DialogHeader>
          <DialogTitle>Are you sure you want to delete this task?</DialogTitle>
        </DialogHeader>

        <DialogFooter className='sm:justify-stretch'>
          <div className='flex items-center gap-3 w-full'>
            <DialogClose
              render={
                <Button type='button' className='flex-1' variant='outline'>
                  Cancel
                </Button>
              }
            />

            <SubmitButton
              type='button'
              onClick={onSubmit}
              isPending={deleteTaskMutation.isPending}
              buttonText='Delete'
              loadingText='Deleting...'
              className='flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90'
            />
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
