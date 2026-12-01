# Como montar o projeto (passo a passo)

```bash
npm create vite@latest biblioteca -- --template react
cd biblioteca
npm install
npm install tailwindcss @tailwindcss/vite
```

1. Substitua `vite.config.js` e crie `jsconfig.json` com os arquivos desta pasta.
2. Deixe `src/index.css` com apenas `@import "tailwindcss";` e então rode:
   ```bash
   npx shadcn@latest init
   npx shadcn@latest add button input card
   ```
   O `init` acrescenta ao `index.css` as variáveis de tema e a linha
   `@custom-variant dark (&:is(.dark *));`, que é a declaração do dark mode por classe (RF6). Confira que ela está lá.
3. Copie `src/` (App, main, components, data, lib) por cima do projeto.
4. `npm run dev` para testar e `npm run build` para garantir que o build passa.
5. Faça 6+ commits ao longo do processo e confira que o link do GitHub aponta para a branch padrão.
