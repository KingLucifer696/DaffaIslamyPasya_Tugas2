import { useState } from 'react';
import type { Todo } from '../App';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSaveEdit = () => {
    if (editText.trim() !== '') {
      onEdit(todo.id, editText);
    }
    setIsEditing(false);
  };

  return (
    <div className={`flex items-center justify-between p-4 rounded-3xl border-2 transition-all duration-300 ${todo.isCompleted ? 'bg-pink-50/50 border-pink-100 opacity-70' : 'bg-white border-pink-200 hover:border-pink-300 hover:shadow-lg hover:shadow-pink-100'}`}>
      
      <div className="flex items-center gap-4 flex-1 min-w-0">
        {/* Checkbox berwarna pink */}
        <input 
          type="checkbox" 
          checked={todo.isCompleted}
          onChange={() => onToggle(todo.id)}
          className="w-6 h-6 accent-pink-500 rounded-full cursor-pointer transition-transform hover:scale-110"
        />
        
        {isEditing ? (
          <input
            type="text"
            autoFocus
            className="flex-1 border-b-2 border-pink-400 bg-transparent focus:outline-none px-2 py-1 text-pink-700 font-medium"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit()}
          />
        ) : (
          <span className={`flex-1 truncate font-medium text-lg ${todo.isCompleted ? 'line-through text-pink-300' : 'text-pink-800'}`}>
            {todo.text}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 ml-4 flex-shrink-0">
        {isEditing ? (
          <button onClick={handleSaveEdit} className="text-sm bg-emerald-400 hover:bg-emerald-500 text-white font-bold py-2 px-4 rounded-full transition-all hover:scale-105 shadow-sm">
            Simpan 🌱
          </button>
        ) : (
          <button onClick={() => setIsEditing(true)} className="text-sm bg-orange-300 hover:bg-orange-400 text-white font-bold py-2 px-4 rounded-full transition-all hover:scale-105 shadow-sm">
            Edit ✏️
          </button>
        )}
        
        <button onClick={() => onDelete(todo.id)} className="text-sm bg-rose-400 hover:bg-rose-500 text-white font-bold py-2 px-4 rounded-full transition-all hover:scale-105 shadow-sm">
          Hapus 🥀
        </button>
      </div>

    </div>
  );
}