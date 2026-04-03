import { useState } from "react";

const Tasks = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Design UI", done: false },
    { id: 2, text: "Fix bugs", done: true },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Tasks</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        {tasks.map(task => (
          <div key={task.id} className="flex items-center gap-3 mb-3">
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span className={task.done ? "line-through text-gray-400" : ""}>
              {task.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tasks;