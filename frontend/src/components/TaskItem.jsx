import React from "react";

const TaskItem = ({ task }) => {
  console.log("TaskItem rendered");

  return (
    <div style={{ border: "1px solid gray", margin: "5px" }}>
      <h3>{task.title}</h3>
      <p>Status: {task.status}</p>
    </div>
  );
};

export default React.memo(TaskItem);