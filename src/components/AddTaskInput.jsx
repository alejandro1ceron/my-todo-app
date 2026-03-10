import { useState, useRef } from "react"; // 🆕 Importamos useRef

function AddTaskInput({ onAdd }) {
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("media");
  
  // 1. Creamos la referencia
  const inputRef = useRef(null);

  const handleSubmit = () => {
    if (input.trim()) {
      onAdd(input, priority);
      setInput("");
      setPriority("media");
      
      // 2. Devolvemos el foco al input
      inputRef.current?.focus();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex gap-2 mb-4">
        <input
          ref={inputRef} // 🆕 Conectamos la referencia al input real
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="¿Qué necesitas hacer?"
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        />
        <button onClick={handleSubmit} className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
          Añadir
        </button>
      </div>
      {/* ... resto del código de prioridades ... */}
    </div>
  );
}

export default AddTaskInput;

