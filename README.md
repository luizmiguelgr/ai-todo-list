# ai-todo-list

Lista de tarefas full-stack: Next.js (App Router) no front e nas rotas de API, Postgres via Drizzle ORM no banco.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) + React 19 + TypeScript
- [Drizzle ORM](https://orm.drizzle.team) + `postgres-js` sobre PostgreSQL
- [Tailwind CSS 4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (`@base-ui/react`)
- [Zod](https://zod.dev) para validação de entrada

## Estrutura do projeto

```
src/
├── app/
│   ├── api/tasks/           rotas HTTP (GET, POST, PATCH, DELETE) — só parsing e status codes
│   ├── layout.tsx, page.tsx
│   └── globals.css
├── components/
│   ├── tasks/                TaskList, TaskForm, TaskSection, TaskItem
│   └── ui/                   primitivos shadcn (button, card, checkbox, input)
├── server/tasks/
│   ├── repository.ts         queries Drizzle
│   ├── service.ts            regras de negócio (criar, listar, toggle, soft delete)
│   └── validation.ts         schema Zod (fonte única do limite de 280 caracteres)
├── db/
│   ├── index.ts               client Drizzle
│   └── schema.ts               tabela tasks
└── lib/
    ├── auth.ts                stub de dev — ver aviso no arquivo
    ├── env.ts                 valida env vars obrigatórias no boot
    └── utils.ts

scripts/
└── test-db-connection.ts     testa a conexão direta com o banco (usa DIRECT_URL)
```

## Como rodar localmente

Pré-requisitos: Node.js 20+ e um banco PostgreSQL (local ou hospedado, ex. Neon/Supabase).

```bash
npm install
```

Crie um `.env.local` na raiz com:

```
DATABASE_URL=   # conexão usada em runtime pela app (pode ser pooled)
DIRECT_URL=     # conexão direta, usada pelo drizzle-kit para migrations
```

Sincronize o schema com o banco:

```bash
npx drizzle-kit push
```

Suba o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando                     | Descrição                                             |
| ---------------------------- | ------------------------------------------------------ |
| `npm run dev`                | Servidor de desenvolvimento (Turbopack)                |
| `npm run build`              | Build de produção                                       |
| `npm run start`              | Sobe o build de produção                                 |
| `npm run lint`                | ESLint                                                   |
| `npm run db:test-connection` | Testa a conexão direta com o banco (`DIRECT_URL`)        |

## API

Todas as rotas operam sobre as tarefas do usuário atual (hoje fixo em `demo-user`, ver `src/lib/auth.ts`).

| Método   | Rota              | Descrição                                    |
| -------- | ----------------- | ---------------------------------------------- |
| `GET`    | `/api/tasks`       | Lista tarefas não excluídas, mais recentes primeiro |
| `POST`   | `/api/tasks`       | Cria tarefa (`{ content: string }`, máx. 280 caracteres) |
| `PATCH`  | `/api/tasks/:id`   | Alterna status entre `pendente` e `concluido`   |
| `DELETE` | `/api/tasks/:id`   | Soft delete (marca `deletedAt`, não remove a linha) |

## Aviso

Não há autenticação real: `getCurrentUserId()` retorna um id fixo. Antes de qualquer uso além de ambiente local, substituir por uma integração de auth de verdade.
