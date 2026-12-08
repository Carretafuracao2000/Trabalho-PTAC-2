export default function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <h2 className="font-semibold">Empréstimos ativos</h2>
      {emprestimos.length === 0 && (
        <p className="text-sm text-stone-600">Nenhum livro emprestado.</p>
      )}
      {emprestimos.map((book) => (
        <div key={book.id} className="flex items-center justify-between gap-2 text-sm">
          <span>{book.title}</span>
          <button
            onClick={() => onDevolver(book)}
            className="rounded-md border border-stone-300 px-3 py-1 hover:bg-stone-100"
          >
            Devolver
          </button>
        </div>
      ))}
    </div>
  );
}
