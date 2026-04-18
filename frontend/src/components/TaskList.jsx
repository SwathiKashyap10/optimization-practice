import React from "react";
import TaskItem from "./TaskItem";

const TaskList = ({ tasks }) => {
  console.log("TaskList rendered");

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} />
      ))}
    </div>
  );
};

export default React.memo(TaskList);