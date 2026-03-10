import { useState, useMemo, useCallback } from "react"; 
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDebounce } from "./hooks/useDebounce";
import { useToggle } from "./hooks/useToggle";
import TaskList from "./components/TaskList";
import AddTaskInput from "./components/AddTaskInput";

function App() {
  // 1. Definimos las notas de ejemplo
  const initialTasks = [
    { id: 1, text: "aprender fundamentos de React", completed: false, priority: "alta" },
    { id: 2, text: "construir una app de tareas", completed: false, priority: "media" },
    { id: 3, text: "nibnop", completed: false, priority: "media" }
  ];

  // 2. Usamos 'tasks-v3' para forzar al navegador a cargar los ejemplos nuevos
  const [tasks, setTasks] = useLocalStorage('tasks-v3', initialTasks);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [hideCompleted, toggleHideCompleted] = useToggle(false);

  const visibleTasks = useMemo(() => {
    const priorityOrder = { alta: 1, media: 2, baja: 3 };
    let list = tasks.filter(t => 
      t.text.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
    if (hideCompleted) {
      list = list.filter(t => !t.completed);
    }
    return [...list].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  }, [tasks, hideCompleted, debouncedSearch]);

  const addTask = useCallback((text, priority = "media") => {
    const newTask = { id: Date.now(), text, completed: false, priority };
    setTasks(prev => [...prev, newTask]);
  }, [setTasks]);

  const removeTask = useCallback((id) => {
    setTasks(prev => prev.filter((t) => t.id !== id));
  }, [setTasks]);

  const toggleTask = useCallback((id) => {
    setTasks(prev => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }, [setTasks]);

  const resetApp = () => {
    if (window.confirm("⚠️ ¿Seguro que quieres eliminar todas las tareas?")) {
      setTasks([]);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto relative z-10">
        <h1 className="text-5xl font-black text-center text-indigo-900 mb-10 tracking-tight" style={{ fontFamily: '"Indie Flower", cursive' }}>
          📝 Mi Tablero de Notas
        </h1>

        <div className="mb-4">
          <input
            type="text"
            placeholder="🔍 Buscar tareas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-indigo-200 bg-white/80 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        <div className="flex justify-end mb-4">
          <label className="flex items-center gap-2 cursor-pointer text-sm text-indigo-700 font-medium">
            <input 
              type="checkbox" 
              checked={hideCompleted} 
              onChange={toggleHideCompleted} 
              className="rounded text-indigo-600 focus:ring-indigo-500"
            />
            Ocultar completadas
          </label>
        </div>

        <AddTaskInput onAdd={addTask} />
        
        <div className="mt-10">
          <TaskList tasks={visibleTasks} onRemove={removeTask} onToggle={toggleTask} />
        </div>

        <div className="mt-6 pt-4 border-t border-indigo-200 flex justify-between text-sm text-indigo-600 font-medium">
          <span>Total: {tasks.length} tareas</span>
          <span>Completadas: {tasks.filter(t => t.completed).length}</span>
        </div>

        <div className="mt-8 text-center">
          <button onClick={resetApp} className="text-xs text-gray-500 underline hover:text-red-600 transition-colors">
            🗑️ Resetear aplicación
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;