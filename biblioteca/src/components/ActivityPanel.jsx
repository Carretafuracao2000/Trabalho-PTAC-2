import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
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
    <Card className="gap-2 p-4">
      <h2 className="font-semibold">Atividade recente</h2>
      {atividades.length === 0 && <p className="text-sm">Nenhuma ação ainda.</p>}
      {atividades.map((texto, indice) => (
        <p key={indice} className="text-sm">{texto}</p>
      ))}
    </Card>
  );
}
