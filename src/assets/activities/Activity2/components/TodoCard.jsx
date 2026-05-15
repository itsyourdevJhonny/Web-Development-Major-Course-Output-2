import { motion } from "framer-motion";

import {
  FaTrash,
  FaCheckCircle
} from "react-icons/fa";

export default function TodoCard({
  task,
  deleteTask,
  toggleComplete,
  index
}) {

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 60
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        delay: index * 0.1
      }}
      whileHover={{
        scale: 1.03
      }}
      className={`todo-card ${
        task.completed ? "completed" : ""
      }`}
    >

      <div className="top-section">

        <h2>
          {task.title}
        </h2>

        <span className={`priority ${task.priority}`}>
          {task.priority}
        </span>

      </div>

      <p>
        {task.description}
      </p>

      <div className="actions">

        <button
          className="complete-btn"
          onClick={() => toggleComplete(task.id)}
        >
          <FaCheckCircle />
        </button>

        <button
          className="delete-btn"
          onClick={() => deleteTask(task.id)}
        >
          <FaTrash />
        </button>

      </div>

    </motion.div>
  );
}