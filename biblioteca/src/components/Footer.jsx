export default function Footer() {
  return (
    <footer className="mt-8 border-t dark:border-stone-700">
      {/* coluna no celular, linha a partir de sm */}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 p-4 text-sm sm:flex-row sm:justify-between">
        <p>Seg a sex, 8h às 18h</p>
        <p>Rua das Letras, 100</p>
        <a href="#" className="underline hover:text-teal-700 focus:ring-2 focus:ring-teal-600">
          Regras de empréstimo
        </a>
      </div>
    </footer>
  );
}
