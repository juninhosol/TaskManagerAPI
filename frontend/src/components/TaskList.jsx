export default function TaskList({ tasks, toggleTask, deleteTask }) {
  if (tasks.length === 0) {
    return <p className="text-gray-500">No tasks yet...</p>;
  }

  
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex justify-between items-start p-4 bg-gray-50 rounded-lg shadow-sm"
        >
          <div>
            <h3
              className={`font-semibold text-lg ${task.completed ? "line-through text-gray-400" : ""
                }`}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="text-sm text-gray-600">{task.description}</p>
            )}
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => toggleTask(task.id)}
              className="px-3 py-1 bg-green-500 text-white text-sm rounded hover:bg-green-600"
            >
              {task.completed ? "Undo" : "Done"}
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>

  );
}
