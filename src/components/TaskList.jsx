import TaskItem from "./TaskItem";

function TaskList({ tasks, onRemove, onToggle }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-20 opacity-40">
        <p className="text-2xl font-bold">El tablero está vacío...</p>
        <p>¡Empieza a pegar tus notas! 📝</p>
      </div>
    );
  }

  return (
    /* Usamos 'grid' para crear columnas. 
       En móviles 1 columna, en tablets 2 y en PC 3 columnas */
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-6">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onRemove={onRemove}
          onToggle={onToggle}
        />
      ))}
    </div>
  );
}

export default TaskList;
