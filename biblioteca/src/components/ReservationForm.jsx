import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { emit } from "@/lib/eventBus";

export default function ReservationForm() {
  const [email, setEmail] = useState(""); // input controlado
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function handleChange(event) {
    setEmail(event.target.value);
    setErro(""); // o erro some quando o usuário digita
  }

  function handleSubmit(event) {
    event.preventDefault(); // não deixa a página recarregar
    const valor = email.trim(); // trim tira os espaços

    // precisa ter @ e um ponto depois do @
    const arroba = valor.indexOf("@");
    const emailValido = arroba > 0 && valor.indexOf(".", arroba) > arroba + 1 && !valor.endsWith(".");

    if (!emailValido) {
      setConfirmacao("");
      setErro("Digite seu e-mail para continuar.");
      return;
    }

    setErro("");
    setConfirmacao(`Reserva enviada para ${valor}.`);
    setEmail("");
    emit(`Reserva enviada: ${valor}`);
  }

  return (
    <Card className="gap-2 p-4">
      <h2 className="font-semibold">Reservar por e-mail</h2>
      <form onSubmit={handleSubmit} noValidate className="space-y-2">
        <Input
          placeholder="seu@email.com"
          value={email}
          onChange={handleChange}
          className="focus:ring-2 focus:ring-teal-600"
        />
        {erro && <p className="text-sm text-red-600">{erro}</p>}
        {confirmacao && <p className="text-sm text-teal-700 dark:text-teal-300">{confirmacao}</p>}
        <Button type="submit">Reservar</Button>
      </form>
    </Card>
  );
}
