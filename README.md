# AgroControl • CI/CD

Aplicação **Next.js** (App Router + TypeScript) com uma **pipeline completa de
CI/CD** usando **GitHub Actions**: a cada `push` na branch `main`, o projeto é
validado (lint), testado, buildado e publicado automaticamente no **GitHub Pages**.

## 🔗 Links

| O quê | Link |
| --- | --- |
| 🌐 **Site publicado (aplicação)** | https://willian-dallagnol.github.io/agro-ci-cd/ |
| 💻 **Repositório (código-fonte)** | https://github.com/Willian-dallagnol/agro-ci-cd |
| ⚙️ **GitHub Actions (execuções da pipeline)** | https://github.com/Willian-dallagnol/agro-ci-cd/actions |

> O **site publicado** é a aplicação rodando no GitHub Pages.
> O **repositório** é o código-fonte. São coisas diferentes — não confunda os dois.

---

## 🧱 Stack

- **Next.js 16** com export estático (`output: "export"`)
- **TypeScript**
- **ESLint** (validação de código)
- **Jest + React Testing Library** (testes)
- **GitHub Actions** (CI/CD)
- **GitHub Pages** (hospedagem)

---

## 🚀 Rodando localmente

```bash
npm ci            # instala as dependências (usa o package-lock.json)
npm run dev       # ambiente de desenvolvimento em http://localhost:3000
npm run lint      # validação de código (ESLint)
npm run test      # testes (Jest)
npm run build     # build de produção (gera a pasta out/)
```

---

## 🔁 Pipeline de CI/CD

O workflow fica em `.github/workflows/main.yml` e roda em `push` **e**
`pull_request` para a branch `main`. Ele tem dois jobs:

1. **CI — Lint, Test & Build**: `npm ci` → `npm run lint` → `npm run test` →
   `npm run build`. Em PRs, para por aqui (valida sem publicar).
2. **CD — Deploy no GitHub Pages**: só roda em `push` na `main` e **depois** do
   CI passar. Publica a pasta `out/` no GitHub Pages via `actions/deploy-pages`.

---

## ⚙️ Configuração do GitHub Pages (passo obrigatório)

Para o site ficar público (e não dar **404**), o GitHub Pages precisa usar o
**GitHub Actions** como fonte de publicação:

1. No repositório, vá em **Settings → Pages**.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Faça um `push` na `main` (ou re-execute o workflow na aba **Actions**).
4. Após o job de deploy concluir, o site fica em
   `https://willian-dallagnol.github.io/agro-ci-cd/`.

> O workflow já chama `actions/configure-pages` com `enablement: true`, que
> tenta habilitar o Pages automaticamente. Se a sua conta/permissões não
> permitirem a ativação automática, faça o passo manual acima.

---

## 🔐 Sobre os Secrets

Este projeto usa o **`GITHUB_TOKEN`**, que o GitHub Actions **injeta
automaticamente** em cada execução — você **não precisa criar nenhum secret
manualmente**. As permissões necessárias (`pages: write`, `id-token: write`)
já estão declaradas no próprio workflow.

> Se tivéssemos optado pela Vercel, aí sim seria preciso cadastrar um
> `VERCEL_TOKEN` em **Settings → Secrets and variables → Actions**.

---

## ✅ Testes

Os testes ficam em `app/__tests__/`:

- `PipelineStage.test.tsx` — cobre o componente isolado de estágio.
- `page.test.tsx` — cobre a **página principal** (título, lista de estágios e
  seus status), validando o comportamento real da aplicação.
