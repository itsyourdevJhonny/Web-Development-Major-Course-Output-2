import { useState } from "react";

import "./styles.css";

import TodoForm from "./components/TodoForm";
import TodoCard from "./components/TodoCard";

export default function App() {

  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="activity1">

      <div className="header">
        <h1>
          Modern Todo List
        </h1>

        <p>
          This activity demonstrates ReactJS form handling,
          dynamic rendering, reusable components,
          state management, and interactive UI design.
        </p>
      </div>

      <TodoForm addTask={addTask} />

      <div className="task-grid">
        {tasks.map((task, index) => (
          <TodoCard
            key={task.id}
            task={task}
            index={index}
            deleteTask={deleteTask}
            toggleComplete={toggleComplete}
          />
        ))}
      </div>

    </div>
  );
}