# 🌐 Frontend - Gestor de Tareas

Este es el **frontend** del proyecto **Gestor de Tareas**, desarrollado en **React 19 con Vite** y estilizado con **Tailwind CSS 4**.  
Se conecta al backend en **Spring Boot** para gestionar tareas: crear, listar, editar, eliminar y marcar como completadas.

---

## ⚙️ Tecnologías utilizadas
- React 19
- Vite
- TypeScript
- Tailwind CSS 4
- Axios (para consumir la API REST)
- Node.js (22)
- npm

---

## ▶️ Cómo ejecutar

### 1. Clonar el repositorio
```bash
git clone https://github.com/blackgoku-97/gestor-tareas.git
cd gestor-tareas/frontend
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Ejecutar la aplicación
```bash
npm run dev
El servidor se iniciará en:
http://localhost:5173
```

---

## 📡 Conexión con el backend
```
El frontend consume la API REST expuesta por el backend en 
http://localhost:8080/api/tasks

Opcionalmente:

Puedes configurar la URL del backend en el archivo:
src/config/api.ts

Ejemplo:
export const API_URL = "http://localhost:8080/api/tasks";
```

---

## 🧪 Pruebas en el navegador
```
1. 	Inicia el backend (en la carpeta backend/ con mvn spring-boot:run).
2. 	Inicia el frontend (en la carpeta frontend/ con npm run dev).
3. 	Abre http://localhost:5173 en tu navegador.
4. 	Prueba el flujo completo:
    • 	Crear una tarea.
    • 	Listar tareas.
    • 	Editar tarea.
    • 	Eliminar tarea.
```

---

## 📂 Estructura del proyecto
```
frontend/
├── src/
│   ├── components/       # Componentes reutilizables
│   ├── index.css         # Estilos globales
│   ├── App.tsx           # Componente raíz
│   └── main.tsx          # Punto de entrada
├── public/
├── package.json
└── vite.config.ts
```

---

## 📌 Autor
```
Desarrollado por Ricardo
Ingeniero Informático freelance, especializado en backend/mobile y soluciones reproducibles.
```

---