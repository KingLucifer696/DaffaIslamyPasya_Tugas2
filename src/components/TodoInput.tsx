import { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    onAdd(inputValue);
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        className="flex-1 bg-white/80 text-pink-900 border-2 border-pink-200 rounded-full px-6 py-3 focus:outline-none focus:border-pink-400 focus:ring-4 focus:ring-pink-100 transition-all placeholder:text-pink-300 shadow-inner"
        placeholder="Ketik tugas barumu di sini... 🌻"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button 
        type="submit" 
        className="bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white font-bold py-3 px-6 rounded-full transition-all shadow-md shadow-pink-200 hover:scale-105 active:scale-95"
      >
        Tambah 🌼
      </button>
    </form>
  );
}