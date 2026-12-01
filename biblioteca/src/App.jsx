import { useState } from "react";
import { books } from "@/data/books";
import { emit } from "@/lib/eventBus";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";

export default function App() {
 
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [escuro, setEscuro] = useState(false);

  const livrosVisiveis =
    generoAtivo === "Todos" ? books : books.filter((book) => book.genre === generoAtivo);

  function escolherGenero(genero) {
    setGeneroAtivo(genero);
    emit(`Filtro aplicado: ${genero}`);
  }

  function emprestar(book) {
    const jaEmprestado = emprestimos.some((item) => item.id === book.id);
    if (!book.available || jaEmprestado) return;
    setEmprestimos([...emprestimos, book]); 
    emit(`Livro emprestado: ${book.title}`);
  }

  function devolver(book) {
    setEmprestimos(emprestimos.filter((item) => item.id !== book.id));
    emit(`Livro devolvido: ${book.title}`);
  }

  return (
    
    <div className={escuro ? "dark" : ""}>
      <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-stone-900 dark:text-stone-100">
        <Header
          total={emprestimos.length}
          escuro={escuro} 
          onAlternarTema={() => setEscuro(!escuro)} 
        />

        <main className="mx-auto max-w-6xl space-y-6 p-4">
          <FilterBar generoAtivo={generoAtivo} onEscolher={escolherGenero} />
          <BookGrid books={livrosVisiveis} emprestimos={emprestimos} onEmprestar={emprestar} /> 

          <div className="grid gap-4 md:grid-cols-3">
            <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
            <ReservationForm />
            <ActivityPanel />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}
