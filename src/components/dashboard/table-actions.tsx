"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EditTaskDialog } from "./tasks/edit-task-dialog";
import { DeleteTaskDialog } from "./tasks/delete-task-dialog";
import { Trash, FilePen, EllipsisVertical } from "lucide-react";

type Props = {
  taskId: string;
};

export function TableActions({ taskId }: Props) {
  const [openEditTaskDialog, setOpenEditTaskDialog] = useState(false);
  const [openDeleteTaskDialog, setOpenDeleteTaskDialog] = useState(false);

  const handleEditTask = () => {
    setOpenEditTaskDialog(true);
  };

  const handleDeleteTask = () => {
    setOpenDeleteTaskDialog(true);
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <Button
            variant='ghost'
            className='flex size-8 text-muted-foreground data-[state=open]:bg-muted'
            size='icon'>
            <EllipsisVertical />
            <span className='sr-only'>Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-32'>
          <DropdownMenuItem onClick={handleEditTask}>
            <FilePen /> Edit
          </DropdownMenuItem>
          <DropdownMenuItem onClick={handleDeleteTask} variant='destructive'>
            <Trash /> Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {openEditTaskDialog && (
        <EditTaskDialog
          taskId={taskId}
          setOpenEditTaskDialog={setOpenEditTaskDialog}
        />
      )}

      {openDeleteTaskDialog && (
        <DeleteTaskDialog
          taskId={taskId}
          setOpenDeleteTaskDialog={setOpenDeleteTaskDialog}
        />
      )}
    </>
  );
}
