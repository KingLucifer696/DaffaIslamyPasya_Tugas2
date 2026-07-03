import { useState, useEffect } from 'react';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoItem from './components/TodoItem';

export interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('floral-todos');
    if (savedTodos) {
      return JSON.parse(savedTodos);
    }
    return [];
  });

  const incompleteCount = todos.filter(todo => !todo.isCompleted).length;

  useEffect(() => {
    document.title = `🌸 ${incompleteCount} Tugas Bunga 🌸`;
  }, [incompleteCount]);

  useEffect(() => {
    localStorage.setItem('floral-todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now(), text, isCompleted: false };
    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  };

  const editTodo = (id: number, newText: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  return (
    // Background gradasi pastel pink ke ungu muda
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex items-center justify-center p-4 sm:p-8 font-sans">
      {/* Container utama dengan efek glassmorphism (transparan buram) */}
      <div className="bg-white/70 backdrop-blur-md border-2 border-pink-200 w-full max-w-lg rounded-[3rem] shadow-xl shadow-pink-200/50 p-6 md:p-10">
        
        <Header incompleteCount={incompleteCount} />
        
        <TodoInput onAdd={addTodo} />
        
        <div className="mt-8 space-y-4">
          {todos.length === 0 ? (
            <p className="text-center text-pink-400 font-medium animate-bounce mt-10">
              Belum ada tugas nih~ 🌸 Yuk tambah!
            </p>
          ) : (
            todos.map(todo => (
              <TodoItem 
                key={todo.id} 
                todo={todo} 
                onToggle={toggleTodo} 
                onDelete={deleteTodo} 
                onEdit={editTodo} 
              />
            ))
          )}
        </div>

      </div>
    </div>
  );
}