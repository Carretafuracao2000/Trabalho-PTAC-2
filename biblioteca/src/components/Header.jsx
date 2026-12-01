import { Button } from "@/components/ui/button";

export default function Header({ total, escuro, onAlternarTema }) {
  return (
    <header className="border-b bg-white dark:border-stone-700 dark:bg-stone-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <div>
          <h1 className="text-xl font-bold text-teal-700 dark:text-teal-300">Biblioteca Lumen</h1>
          {/* hidden no celular, aparece a partir de sm */}
          <span className="hidden text-sm text-stone-500 sm:inline">Encontre e empreste livros</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{`Empréstimos (${total})`}</span>
          <Button variant="outline" onClick={onAlternarTema} className="hover:bg-stone-100">
            {escuro ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}
