import { useState } from "react";
import { emit } from "@/lib/eventBus";

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  const [consultando, setConsultando] = useState(false);
  const [resultado, setResultado] = useState("");

  function consultar() {
    setConsultando(true);
    setResultado("");

    setTimeout(() => {
      setConsultando(false);
      setResultado(available ? "Disponível para empréstimo" : "Indisponível no momento");
      emit(`Consulta concluída: ${title}`);
    }, 800);
  }

  return (
    <div className="rounded-lg border bg-white p-4 shadow-sm hover:shadow-lg">
      <div className="overflow-hidden rounded">
        <div className="flex h-28 items-center justify-center bg-teal-600 text-4xl font-bold text-white">
          {title[0]}
        </div>
      </div>

      <h2 className="mt-2 font-semibold">{title}</h2>
      <p className="text-sm text-stone-500">{author}</p>
      <p className="text-xs text-stone-500">{`${genre} · ${pages} páginas`}</p>

      <button
        onClick={() => onEmprestar(book)}
        disabled={!available || emprestado}
        className="mt-3 w-full rounded-md bg-teal-700 px-3 py-2 text-sm text-white hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-stone-400"
      >
        {emprestado ? "Emprestado" : "Emprestar"}
      </button>

      <button
        onClick={consultar}
        disabled={consultando}
        className="mt-2 w-full rounded-md border border-stone-300 px-3 py-2 text-sm hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-60"
      >
        Consultar disponibilidade
      </button>

      {consultando && <p className="mt-2 text-sm">Consultando...</p>}
      {resultado && <p className="mt-2 text-sm">{resultado}</p>}
    </div>
  );
}
