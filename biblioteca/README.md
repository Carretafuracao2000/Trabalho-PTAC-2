# Biblioteca Lumen

Catálogo de biblioteca feito com React 18, Vite, Tailwind CSS v4 e shadcn/ui: filtro por gênero, empréstimos com contador, reserva por e-mail, consulta de disponibilidade, painel de atividade e tema claro/escuro.

## Como rodar
```bash
npm install
npm run dev
```

## Decisões técnicas
- **Estado elevado no `App`**: `generoAtivo`, `emprestimos` e `tema` vivem no `App` e descem por props. A `FilterBar` não guarda estado próprio.
- **Estado mínimo**: o contador `Empréstimos (n)` é `emprestimos.length`, e a lista filtrada é derivada de `generoAtivo`. Nada é guardado duas vezes.
- **Imutabilidade**: `[...anterior, book]` e `filter`, nunca `push`.
- **Dados separados**: `src/data/books.js` (12 livros, 6 gêneros).
- **Dark mode**: a classe `dark` fica no `<div>` raiz e a variante `dark` é declarada por `@custom-variant` no `index.css` (Tailwind v4).
- **Observer**: `src/lib/eventBus.js` com `subscribe` (retorna unsubscribe) e `emit`.

## RF7 — o que aparece primeiro no console?
```js
setTimeout(() => console.log("macrotask"), 0);
Promise.resolve().then(() => console.log("microtask"));
console.log("sincrono");
```
Ordem: **`sincrono` → `microtask` → `macrotask`**.

O `console.log('sincrono')` roda direto na **call stack**, então sai primeiro. Quando a stack esvazia, o event loop esvazia a fila de **microtasks** (onde cai o callback do `Promise.then`) antes de qualquer outra coisa, e por isso `microtask` vem em segundo. Só depois o event loop pega uma **macrotask** (o callback do `setTimeout`, que ficou na callback queue), e `macrotask` sai por último, mesmo com delay 0.

## Diagrama do Observer
```mermaid
flowchart LR
  A[App: filtro, emprestar, devolver] -->|emit| B((eventBus))
  C[BookCard: consulta] -->|emit| B
  D[ReservationForm] -->|emit| B
  B -->|listener| E[ActivityPanel via useEffect]
```

## Capturas de tela
(adicione: desktop, celular e tema escuro)

## Commits
(cole aqui a saída de `git log --oneline`) 
