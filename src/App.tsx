import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="p-6 border-b border-gray-700">
        <h1 className="text-3xl font-bold">Gestor de Tareas</h1>
      </header>

      <main className="p-6">
        <TaskList />
      </main>
    </div>
  );
}