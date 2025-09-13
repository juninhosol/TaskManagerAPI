import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

export default function App() {
  // 🔹 aqui você cria o estado das tarefas
  const [tasks, setTasks] = useState([]);
  // 🔹 aqui você cria o estado do filtro
  const [filter, setFilter] = useState("all");

  // 🔹 aplica o filtro
  const filteredTasks = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  // 🔹 funções de CRUD
  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <>
      {/* Filtros */}
      <div className="flex space-x-3 mb-4 justify-center">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded ${filter === "all" ? "bg-blue-400 text-white" : "bg-gray-200"}`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`px-3 py-1 rounded ${filter === "active" ? "bg-yellow-400 text-white" : "bg-gray-200"}`}
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`px-3 py-1 rounded ${filter === "completed" ? "bg-green-400 text-white" : "bg-gray-200"}`}
        >
          Completed
        </button>
      </div>

      {/* Card centralizado */}
      <div className="h-full flex items-center justify-center">
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
          <h1 className="text-3xl font-bold mb-4 text-blue-600">Task Manager</h1>
          <TaskForm addTask={addTask} />
          <TaskList
            tasks={filteredTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        </div>
      </div>
    </>
  );
}
