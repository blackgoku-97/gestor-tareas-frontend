import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Gestor de Tareas
      </h1>
      <div className="w-full max-w-lg bg-white shadow-md rounded-lg p-6">
        <TaskList />
      </div>
    </div>
  );
}