interface HeaderProps {
  incompleteCount: number;
}

export default function Header({ incompleteCount }: HeaderProps) {
  return (
    <div className="mb-8 border-b-2 border-pink-200 border-dashed pb-6 text-center">
      <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-400 tracking-tight mb-3">
        🌷 My Floral Tasks 🌷
      </h1>
      <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-pink-100 border border-pink-300 text-pink-600 text-sm font-bold shadow-sm">
        Sisa {incompleteCount} kuncup tugas 🌿
      </div>
    </div>
  );
}