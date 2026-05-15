import { useState } from "react";

export default function TodoForm({ addTask }) {

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title || !form.description) {
      alert("Please fill all fields");
      return;
    }

    const newTask = {
      id: Date.now(),
      ...form,
      completed: false
    };

    addTask(newTask);

    setForm({
      title: "",
      description: "",
      priority: "Medium"
    });
  };

  return (
    <form
      className="todo-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        name="title"
        placeholder="Task Title"
        value={form.title}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Task Description"
        value={form.description}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button type="submit">
        Add Task
      </button>

    </form>
  );
}