import { useEffect, useState } from "react";
import type { Task } from "../types/Task";
import { getTasks, addTask, updateTask, deleteTask } from "../db";

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [creating, setCreating] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    getTasks().then(setTasks);
  }, []);

  const toggleCompleted = async (task: Task) => {
    const updated = { ...task, completed: !task.completed };
    await updateTask(updated);
    setTasks(tasks.map(t => (t.id === task.id ? updated : t)));
  };

  const removeTask = async (id?: number) => {
    if (!id) return;
    await deleteTask(id);
    setTasks(tasks.filter(t => t.id !== id));
  };

  const startEdit = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description);
  };

  const saveEdit = async () => {
    if (!editingTask) return;
    const updated = { ...editingTask, title, description };
    await updateTask(updated);
    setTasks(tasks.map(t => (t.id === editingTask.id ? updated : t)));
    setEditingTask(null);
    setTitle("");
    setDescription("");
  };

  const startCreate = () => {
    setCreating(true);
    setTitle("");
    setDescription("");
  };

  const saveCreate = async () => {
    const newTask = { title, description, completed: false };
    const created = await addTask(newTask);
    setTasks([...tasks, created]);
    setCreating(false);
    setTitle("");
    setDescription("");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Lista de Tareas</h2>
        <button
          onClick={startCreate}
          className="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Nueva tarea
        </button>
      </div>

      <ul className="space-y-3">
        {tasks.map(task => (
          <li
            key={task.id}
            className="flex items-center justify-between border border-gray-700 rounded-lg p-3 shadow-sm bg-gray-800"
          >
            <div>
              <p className="font-bold">{task.title}</p>
              <p className="text-sm text-gray-300">{task.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleCompleted(task)}
                className={`px-2 py-1 rounded text-white ${
                  task.completed
                    ? "bg-green-500 hover:bg-green-600"
                    : "bg-gray-600 hover:bg-gray-700"
                }`}
              >
                {task.completed ? "Completada" : "Pendiente"}
              </button>
              <button
                onClick={() => startEdit(task)}
                className="px-2 py-1 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors"
              >
                Editar
              </button>
              <button
                onClick={() => removeTask(task.id)}
                className="px-2 py-1 rounded bg-red-500 text-white hover:bg-red-600 transition-colors"
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Modal de edición */}
      {editingTask && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="rounded-lg shadow-lg p-6 w-full max-w-md bg-gray-800 text-white">
            <h3 className="text-lg font-semibold mb-4">Editar tarea</h3>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full border border-gray-600 rounded px-3 py-2 mb-3 bg-gray-700 text-white"
              placeholder="Título"
            />
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full border border-gray-600 rounded px-3 py-2 mb-3 bg-gray-700 text-white"
              placeholder="Descripción"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={saveEdit}
                className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600"
              >
                Guardar
              </button>
              <button
                onClick={() => setEditingTask(null)}
                className="px-4 py-2 rounded bg-gray-600 text-white hover:bg-gray-700"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal de creación */}
      {creating && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div className="rounded-lg shadow-lg p-6 w-full max-w-md bg-gray-800 text-white">
            <h3 className="text-lg font-semibold mb-4">Nueva tarea</h3>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full border border-gray-600 rounded px-3 py-2 mb-3 bg-gray-700 text-white"
              placeholder="Título"
            />
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full border border-gray-600 rounded px-3 py-2 mb-3 bg-gray-700 text-white"
              placeholder="Descripción"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={saveCreate}
                className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600"
              >
                Crear
              </button>
              <button
                onClick={() => setCreating(false)}
                className="px-4 py-2 rounded bg-gray-600 text-white hover:bg-gray-700"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}