import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <Card className="gap-2 p-4">
      <h2 className="font-semibold">Empréstimos ativos</h2>
      {emprestimos.length === 0 && <p className="text-sm">Nenhum livro emprestado.</p>}
      {emprestimos.map((book) => (
        <div key={book.id} className="flex items-center justify-between text-sm">
          <span>{book.title}</span>
          <Button size="sm" variant="outline" onClick={() => onDevolver(book)}>
            Devolver
          </Button>
        </div>
      ))}
    </Card>
  );
}
