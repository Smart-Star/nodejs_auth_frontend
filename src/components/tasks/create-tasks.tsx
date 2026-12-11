"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { PlusSquare } from "lucide-react";
import { CreateTaskDialog } from "../dashboard/tasks/create-task-dialog";

export function CreateTasks() {
  const [openCreateTaskDialog, setOpenCreateTaskDialog] = useState(false);

  const handleCreateTask = () => {
    setOpenCreateTaskDialog(true);
  };

  return (
    <>
      <div className='flex items-center justify-end'>
        <Button size='lg' className='pr-3' onClick={handleCreateTask}>
          <PlusSquare strokeWidth={1.7} className='size-5' />
          Create New Task
        </Button>
      </div>

      {openCreateTaskDialog && (
        <CreateTaskDialog setOpenCreateTaskDialog={setOpenCreateTaskDialog} />
      )}
    </>
  );
}
