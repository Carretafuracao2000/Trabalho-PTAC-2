import { useEffect, useState } from "react";
import { subscribe } from "@/lib/eventBus";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const cancelar = subscribe((message) => {
      setAtividades((anterior) => [message, ...anterior].slice(0, 5));
    });

    return cancelar;
  }, []);

  return (
    <div className="rounded-lg border bg-white p-4">
      <h2 className="font-semibold">Atividade recente</h2>
      {atividades.length === 0 && (
        <p className="text-sm text-stone-600">Nenhuma ação ainda.</p>
      )}
      {atividades.map((texto, indice) => (
        <p key={indice} className="text-sm">{texto}</p>
      ))}
    </div>
  );
}
