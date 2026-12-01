import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { emit } from "@/lib/eventBus";

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  const [consultando, setConsultando] = useState(false);
  const [resultado, setResultado] = useState("");

  // Simula uma requisição: a Promise só resolve depois de 800ms
  function consultar() {
    setConsultando(true);
    setResultado("");
    new Promise((resolve) => setTimeout(() => resolve(available), 800)).then((disponivel) => {
      setConsultando(false);
      setResultado(disponivel ? "Disponível para empréstimo" : "Indisponível no momento");
      emit(`Consulta concluída: ${title}`);
    });
  }

  return (
    <Card className="group gap-2 p-4 hover:shadow-lg">
      {/* Capa placeholder: inicial do título, cresce no hover do card */}
      <div className="overflow-hidden rounded">
        <div className="flex h-28 items-center justify-center bg-teal-600 text-4xl font-bold text-white transition group-hover:scale-110">
          {title[0]}
        </div>
      </div>
      <h2 className="font-semibold">{title}</h2>
      <p className="text-sm text-stone-500">{author}</p>
      <p className="text-xs text-stone-500">{`${genre} · ${pages} páginas`}</p>

      <Button onClick={() => onEmprestar(book)} disabled={!available || emprestado}>
        {emprestado ? "Emprestado" : "Emprestar"}
      </Button>
      <Button variant="outline" onClick={consultar} disabled={consultando}>
        Consultar disponibilidade
      </Button>
      {consultando && <p className="text-sm">Consultando...</p>}
      {resultado && <p className="text-sm">{resultado}</p>}
    </Card>
  );
}
