# Biblioteca Lumen

Projeto de catálogo de biblioteca feito com React, Vite e Tailwind CSS. Nele é possível ver os livros, filtrar por gênero, fazer empréstimos, devolver livros, consultar a disponibilidade e enviar uma reserva por e-mail.

## Como executar

Entre na pasta `biblioteca` e rode os comandos:

```bash
npm install
npm run dev
```

## Algumas partes do projeto

- `App.jsx`: controla os filtros e os empréstimos.
- `data/books.js`: tem os livros que aparecem no catálogo.
- `BookCard.jsx`: mostra as informações de cada livro.
- `FilterBar.jsx`: permite filtrar os livros por gênero.
- `LoanPanel.jsx`: mostra os livros emprestados.
- `ReservationForm.jsx`: recebe o e-mail para fazer uma reserva.
- `ActivityPanel.jsx`: mostra as últimas ações feitas na página.
- `eventBus.js`: avisa o painel quando alguma ação acontece.

O projeto usa apenas o tema claro. Os botões, cartões e campo de e-mail foram feitos diretamente nos componentes, sem usar shadcn/ui.

## Observação

A reserva e a consulta de disponibilidade são demonstrações do funcionamento da interface. O projeto não envia e-mails de verdade e não usa banco de dados.
