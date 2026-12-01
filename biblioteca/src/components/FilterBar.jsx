import { genres } from "@/data/books";

// Sem estado próprio: o gênero ativo vem do App por props
export default function FilterBar({ generoAtivo, onEscolher }) {
  const opcoes = ["Todos", ...genres];

  return (
    <div className="flex flex-wrap gap-2">
      {opcoes.map((genero) => (
        <button
          key={genero}
          aria-pressed={genero === generoAtivo}
          onClick={() => onEscolher(genero)}
          className={`rounded-full border px-4 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 ${
            genero === generoAtivo
              ? "bg-teal-700 text-white"
              : "bg-white text-stone-900 hover:bg-stone-100"
          }`}
        >
          {genero}
        </button>
      ))}
    </div>
  );
}
