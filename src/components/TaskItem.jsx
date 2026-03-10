import { Trash2 } from 'lucide-react'; 



const getPostitStyle = (id) => {

  const colors = ['bg-yellow-100', 'bg-blue-100', 'bg-pink-100', 'bg-green-100'];

  const rotations = ['rotate-1', '-rotate-1', 'rotate-2', '-rotate-2'];

  return `${colors[id % 4]} ${rotations[id % 4]}`;

};



function TaskItem({ task, onRemove, onToggle }) {

  const { id, text, completed, priority } = task;

  const postitStyle = getPostitStyle(id);



  const priorityBadge = {

    alta: 'bg-red-200 text-red-800',

    media: 'bg-yellow-200 text-yellow-800',

    baja: 'bg-green-200 text-green-800',

  };



  return (

    <div className={`transition-all duration-300 transform hover:scale-105 hover:z-10 ${postitStyle} aspect-square p-6 shadow-xl border-t-8 border-black/5 relative group`}>

      <div className="flex flex-col h-full">

        <div className="flex justify-between items-start mb-4">

          <input

            type="checkbox"

            checked={completed}

            onChange={() => onToggle(id)}

            className="w-5 h-5 cursor-pointer accent-indigo-600 shadow-sm"

          />

          <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded shadow-sm ${priorityBadge[priority]}`}>

            {priority}

          </span>

        </div>

        <p className={`text-gray-800 font-medium text-lg leading-tight flex-1 ${completed ? 'line-through opacity-40' : ''}`}>

          {text}

        </p>

        <div className="flex justify-end mt-2">

          <button

            onClick={() => onRemove(id)}

            className="p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600 active:scale-95"

          >

            <Trash2 size={18} />

          </button>

        </div>

      </div>

    </div>

  );

}



export default TaskItem; 