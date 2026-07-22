# Crivo Monorepo

Monorepo Nx com três microfrontends **Next.js 16** (App Router) compostos via
**Next.js Multi-Zones**, com UI compartilhada (**Tailwind CSS v4** +
**shadcn/ui**) entre eles.

## Arquitetura

| App       | Porta | Papel                                                                |
| --------- | ----- | --------------------------------------------------------------------- |
| `shell`   | 3000  | Zone principal. Serve `/` e faz proxy de `/reports/*` e `/crm/*`.     |
| `reports` | 3001  | Zone independente. Todas as suas rotas e assets vivem sob `/reports`. |
| `crm`     | 3002  | Zone independente. Todas as suas rotas e assets vivem sob `/crm`.     |

Cada app é um projeto Next.js **completo e independente** (próprio App
Router, build e deploy). A composição acontece em nível de rota, não de
componente:

- `apps/reports/next.config.js` e `apps/crm/next.config.js` definem
  `basePath: '/reports'` / `'/crm'`, então todas as páginas e os assets
  estáticos (`_next/static/...`) de cada app já nascem prefixados.
- `apps/shell/next.config.js` define `rewrites()` que encaminha cada prefixo
  para a URL do zone correspondente (`http://localhost:3001`,
  `http://localhost:3002` em dev — configurável via `REPORTS_ZONE_URL` e
  `CRM_ZONE_URL`).
- Navegação entre zones usa `<a href="/reports">` (hard navigation), nunca
  `next/link` — são aplicações Next.js distintas.

> **Por que Multi-Zones e não Module Federation?** Os apps usam App Router.
> A lib mais usada para Module Federation em Next.js
> (`@module-federation/nextjs-mf`) recusa explicitamente rodar com App
> Router. Multi-Zones é o padrão oficial (Vercel/Next.js) para compor
> múltiplos apps Next.js mantendo App Router e SSR de cada um intactos. A
> troca é: não há compartilhamento de componentes React em runtime entre os
> apps — o que é compartilhado (Header, componentes de UI) é compilado em
> build-time dentro de cada app, veja a seção seguinte.

## UI compartilhada entre as zones

Como as zones são apps independentes, "compartilhar" aqui significa **uma
lib de código-fonte importada em build-time por cada app** — não runtime
sharing. Cada zone compila sua própria cópia; o resultado visual é idêntico
porque é o mesmo código-fonte.

| Lib               | Path alias      | Conteúdo                                                   |
| ------------------ | --------------- | ------------------------------------------------------------ |
| `libs/ui-header`   | `@crivo/ui-header` | Componente `Header` (nav entre zones)                      |
| `libs/ui`          | `@crivo/ui`        | Componentes shadcn/ui (`Button`, `Card`, `Badge`, ...), `ThemeProvider`, `cn`, fontes |

Isso é possível graças ao path mapping em [tsconfig.base.json](tsconfig.base.json)
(`@crivo/ui-header` e `@crivo/ui` apontando para `libs/*/src/index.ts`) — o
bundler de cada app (Next.js/Turbopack) resolve o alias e compila o código
normalmente, como se fosse local.

**Pegadinha do Tailwind v4:** o scan automático de classes só percorre a
árvore do próprio app. Toda lib nova consumida por um app **precisa** ser
declarada explicitamente no `global.css` daquele app:

```css
@source '../../../../libs/ui-header/src';
@source '../../../../libs/ui/src';
```

Sem isso, as classes usadas dentro da lib compartilhada não entram no CSS
gerado e o componente renderiza sem estilo.

### shadcn/ui

Instalado com o style `base-nova` (padrão atual do `shadcn`, baseado em
[Base UI](https://base-ui.com) em vez de Radix). O tema (variáveis CSS,
`oklch`, dark mode) vive em [libs/ui/src/theme.css](libs/ui/src/theme.css) e
é importado por cada app **depois** de `@import 'tailwindcss'`:

```css
@import 'tailwindcss';
@import '../../../../libs/ui/src/theme.css';
```

Dark mode é *class-based* (`.dark`, via `@custom-variant dark`), controlado
pelo `ThemeProvider` (`next-themes`) que cada `layout.tsx` usa envolvendo o
`<body>`. Ele já vem com um atalho de teclado: tecle **`d`** em qualquer
zone para alternar claro/escuro.

**Como adicionar um novo componente shadcn:** a CLI (`npx shadcn@latest
add ...`) espera um `package.json` + `components.json` no diretório onde
roda, o que os apps deste repo não têm (todos usam o `package.json` da
raiz). Rodar a CLI direto em `apps/<app>` faz ela **criar um projeto
Next.js novo** dentro da pasta — não faça isso. O fluxo seguro:

1. Rode a CLI num diretório descartável fora do repo (ex.: `/tmp/shadcn-extract`):
   ```sh
   mkdir -p /tmp/shadcn-extract && cd /tmp/shadcn-extract
   npx shadcn@latest init --defaults --no-monorepo -y
   npx shadcn@latest add <componente> -y
   ```
2. Copie o(s) arquivo(s) gerados em `components/ui/*.tsx` para
   `libs/ui/src/components/`.
3. Troque o import `@/lib/utils` por `../lib/utils` (alias do template,
   não existe neste monorepo).
4. Exporte o componente em [libs/ui/src/index.ts](libs/ui/src/index.ts).
5. Adicione ao `package.json` raiz qualquer dependência nova que o
   componente trouxe (ex. `@base-ui/react/*`, `class-variance-authority`).

## Pré-requisitos

- Node.js 20+ (testado com Node 24)
- npm (o repo usa `package-lock.json`)

## Instalação

```sh
npm install
```

## Rodando em desenvolvimento

As três zones precisam estar de pé simultaneamente para os proxies do
shell funcionarem.

Subir as três juntas:

```sh
npm run dev
```

Ou individualmente (em terminais separados):

```sh
npm run dev:shell     # http://localhost:3000
npm run dev:reports   # http://localhost:3001
npm run dev:crm       # http://localhost:3002
```

Depois de subir:

- `http://localhost:3000` — shell, com links para as demais zones
- `http://localhost:3000/reports` e `http://localhost:3000/crm` — zones
  servidas via proxy do shell
- `http://localhost:3001/reports` e `http://localhost:3002/crm` — zones
  acessadas diretamente

Os dev servers usam Turbopack (padrão do `next dev` no Next 16).

## Build

```sh
npm run build
```

Executa `next build` de `shell`, `reports` e `crm` via Nx (`nx run-many -t
build`). Em produção, configure as variáveis de ambiente
`REPORTS_ZONE_URL` e `CRM_ZONE_URL` no `shell` apontando para a URL pública
de cada zone (ex.: `https://reports.crivo.app`), já que o proxy é feito em
tempo de request.

## Estrutura do repositório

```
apps/
  shell/            # zone principal (porta 3000)
    next.config.js     # rewrites() -> /reports/*, /crm/*
    src/app/
  reports/          # zone (porta 3001)
    next.config.js     # basePath: '/reports'
    src/app/
  crm/              # zone (porta 3002)
    next.config.js     # basePath: '/crm'
    src/app/
libs/
  ui-header/        # Header compartilhado (@crivo/ui-header)
  ui/               # componentes shadcn/ui + tema (@crivo/ui)
nx.json
package.json
tsconfig.base.json
```

## Adicionando um novo microfrontend (zone)

1. Gerar o app:
   ```sh
   npx nx g @nx/next:app apps/<nome>
   ```
   (o `nx.json` já define `style: none, linter: none` como padrão do
   gerador; se ele criar um `apps/<nome>-e2e` com Playwright, apague — os
   apps deste repo não usam e2e).
2. No `next.config.js` do novo app, definir `basePath: '/<nome>'`.
3. No `apps/shell/next.config.js`, adicionar as rotas ao array de
   `rewrites()`:
   ```js
   { source: '/<nome>', destination: `${SEU_ZONE_URL}/<nome>` },
   { source: '/<nome>/:path*', destination: `${SEU_ZONE_URL}/<nome>/:path*` },
   ```
4. Tailwind + UI compartilhada: crie `postcss.config.mjs` (igual aos
   demais apps) e o `global.css`:
   ```css
   @import 'tailwindcss';
   @import '../../../../libs/ui/src/theme.css';

   @source '../../../../libs/ui-header/src';
   @source '../../../../libs/ui/src';
   ```
5. No `layout.tsx`, envolva o `<body>` com `<ThemeProvider>` e renderize o
   `<Header current="<nome>" />` (ambos de `@crivo/ui` / `@crivo/ui-header`)
   — veja `apps/crm/src/app/layout.tsx` como referência. Registre também o
   novo `zone` no type `CrivoZone` e no array `NAV_ITEMS` de
   [libs/ui-header/src/header.tsx](libs/ui-header/src/header.tsx).
6. Fixe a porta de dev do novo app no `project.json`
   (`"command": "next dev -p <porta>"`) e inclua o projeto nos scripts
   `dev`/`build` do `package.json` raiz.

## Comandos Nx úteis

```sh
npx nx graph                       # grafo de dependências do workspace
npx nx show project shell --web    # detalhes/targets resolvidos de um projeto
npx nx run <projeto>:<target>      # roda um target específico
npx nx affected -t build           # roda um target só nos projetos afetados
```

## Notas

- **Aviso de hydration mismatch no `<html>`** (ex.: atributo
  `trancy-version` ou similar aparecendo só no client): é uma extensão de
  browser injetando atributos antes do React hidratar, não um bug do app.
  Por isso todo `layout.tsx` usa `suppressHydrationWarning` na tag
  `<html>` — padrão recomendado pelo próprio Next.js e pelo template do
  shadcn para esse cenário.

[Learn more about this Nx workspace](https://nx.dev/getting-started/intro) ·
[Next.js Multi-Zones docs](https://nextjs.org/docs/app/guides/multi-zones) ·
[shadcn/ui](https://ui.shadcn.com/)
