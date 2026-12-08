import { useState } from "react";
import { emit } from "@/lib/eventBus";

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function handleChange(event) {
    setEmail(event.target.value);
    setErro("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const valor = email.trim();
    const arroba = valor.indexOf("@");
    const emailValido = arroba > 0 && valor.indexOf(".", arroba) > arroba + 1 && !valor.endsWith(".");

    if (!emailValido) {
      setConfirmacao("");
      setErro("Digite um e-mail válido para continuar.");
      return;
    }

    setErro("");
    setConfirmacao(`Reserva enviada para ${valor}.`);
    setEmail("");
    emit(`Reserva enviada: ${valor}`);
  }

  return (
    <div className="rounded-lg border bg-white p-4">
      <h2 className="font-semibold">Reservar por e-mail</h2>
      <form onSubmit={handleSubmit} noValidate className="mt-2 space-y-2">
        <input
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={handleChange}
          className="w-full rounded-md border border-stone-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-600"
        />
        {erro && <p className="text-sm text-red-600">{erro}</p>}
        {confirmacao && <p className="text-sm text-teal-700">{confirmacao}</p>}
        <button
          type="submit"
          className="rounded-md bg-teal-700 px-4 py-2 text-sm text-white hover:bg-teal-800"
        >
          Reservar
        </button>
      </form>
    </div>
  );
}
