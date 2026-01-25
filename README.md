# 🌐 Frontend - Gestor de Tareas
Este es el frontend del proyecto Gestor de Tareas, desarrollado en React 19 con Vite y estilizado con Tailwind CSS 4.
La aplicación es totalmente frontend, sin necesidad de backend, y utiliza IndexedDB (a través de la librería ) para persistir las tareas directamente en el navegador.

---

## ⚙️ Tecnologías utilizadas
- 	React 19
- 	Vite
- 	TypeScript
- 	Tailwind CSS 4
- 	IndexedDB (persistencia local con idb)
- 	Node.js (22)
- 	npm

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
👉 http://localhost:5173

```
---

## 📡 Persistencia de datos
```
Las tareas se almacenan en IndexedDB usando la librería idb.
Esto significa que:
• 	No necesitas un backend para probar la aplicación.
• 	Cada usuario guarda sus tareas en su propio navegador.
• 	Los datos persisten aunque cierres o recargues la página.
```

---

## 🧪 Pruebas en el navegador
```
1. Inicia el frontend con npm run dev.
2. Abre http://localhost:5173 en tu navegador.
3. Prueba el flujo completo:
   • Crear una tarea.
   • Listar tareas.
   • Editar tarea.
   • Eliminar tarea.
   • Marcar como completada.
```

---

## 🎨 Modo oscuro
```
La aplicación se renderiza en modo oscuro fijo para toda la pantalla, ofreciendo una experiencia moderna y consistente.
```

---

## 📂 Estructura del proyecto
```
frontend/
├── src/
│   ├── components/       # Componentes reutilizables (TaskList, etc.)
│   ├── db.ts             # Configuración de IndexedDB con idb
│   ├── types/Task.ts     # Definición del tipo Task
│   ├── index.css         # Estilos globales con Tailwind
│   ├── App.tsx           # Layout base en modo oscuro
│   └── main.tsx          # Punto de entrada
├── public/
├── package.json
└── vite.config.ts
```

---

## 🚀 Deploy en Vercel
```
Puedes desplegar fácilmente el proyecto en Vercel:
1. 	Haz fork o sube tu repo a GitHub.
2. 	Conecta tu cuenta de Vercel con GitHub.
3. 	Importa el proyecto y selecciona la carpeta frontend/.
4. 	Vercel detectará automáticamente Vite + React y configurará el build.
5. 	¡Listo! Obtendrás una URL pública para tu aplicación.
Ejemplo de configuración de build en Vercel:
• 	Framework Preset: Vite
• 	Build Command: npm run build
• 	Output Directory: dist
```

---

## 📌 Autor
```
Desarrollado por Ricardo Pérez
Ingeniero Informático freelance, especializado en frontend/backend/mobile,
con enfoque en soluciones reproducibles y optimización de workflows.
```

---