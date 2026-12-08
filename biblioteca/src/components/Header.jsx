export default function Header({ total }) {
  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <div>
          <h1 className="text-xl font-bold text-teal-700">Biblioteca Lumen</h1>
          <span className="hidden text-sm text-stone-500 sm:inline">
            Encontre e empreste livros
          </span>
        </div>
        <span>Empréstimos ({total})</span>
      </div>
    </header>
  );
}
