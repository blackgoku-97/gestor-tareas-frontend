// src/db.ts
import { openDB } from "idb";
import type { Task } from "./types/Task";

// Inicializa la base de datos
export async function getDB() {
  return openDB("tasks-db", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("tasks")) {
        db.createObjectStore("tasks", { keyPath: "id", autoIncrement: true });
      }
    },
  });
}

// Obtener todas las tareas
export async function getTasks(): Promise<Task[]> {
  const db = await getDB();
  return (await db.getAll("tasks")) as Task[];
}

// Agregar una nueva tarea
export async function addTask(task: Omit<Task, "id">): Promise<Task> {
  const db = await getDB();
  const id = await db.add("tasks", { ...task });
  return { ...task, id: id as number };
}

// Actualizar una tarea existente
export async function updateTask(task: Task): Promise<void> {
  const db = await getDB();
  await db.put("tasks", task);
}

// Eliminar una tarea por ID
export async function deleteTask(id: number): Promise<void> {
  const db = await getDB();
  await db.delete("tasks", id);
}