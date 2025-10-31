✅ To-Do API — TypeScript + Zod + Prisma + Supabase (PostgreSQL)

API RESTful de gerenciamento de tarefas (To-Do List) construída com:

TypeScript (tipagem estática)

Express (roteamento HTTP)

Zod (validação de dados)

Prisma ORM (mapeamento e acesso ao banco)

Supabase (PostgreSQL na nuvem)

🧩 1. Inicializando o projeto
mkdir todo-api-prisma
cd todo-api-prisma
npm init -y

⚙️ 2. Instalando dependências
npm i express zod dotenv
npm i -D typescript tsx tsup prisma @prisma/client @types/node @types/express

🧠 3. Configurando o TypeScript
npx tsc --init


Edite o tsconfig.json:

{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true,
    "moduleResolution": "node"
  }
}

🧱 4. Estrutura de diretórios
src/
 ├── index.ts
 ├── routes/
 │    └── todos.ts
 ├── schemas/
 │    └── todoSchema.ts
 └── lib/
      └── prisma.ts

🔐 5. Conectando ao banco do Supabase

Vá até seu projeto no Supabase
.

Em Project Settings → Database → Connection Info, copie a connection string.
Ela será parecida com:

postgresql://postgres:senha@db.xxxxxx.supabase.co:5432/postgres


Crie um arquivo .env na raiz:

DATABASE_URL="sua_connection_string_do_supabase"
PORT=3000

🧩 6. Configurando o Prisma

Inicialize o Prisma:

npx prisma init


Isso cria:

prisma/
 └── schema.prisma


Edite o arquivo prisma/schema.prisma:

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model Todo {
  id          Int      @id @default(autoincrement())
  title       String
  done        Boolean  @default(false)
  createdAt   DateTime @default(now())
}

🧩 7. Criando as tabelas no banco

Rode o comando para aplicar o schema no banco Supabase:

npx prisma migrate dev --name init

🔧 8. Criando os módulos da aplicação
src/lib/prisma.ts
import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();

src/schemas/todoSchema.ts
import { z } from "zod";

export const todoSchema = z.object({
  title: z
    .string()
    .min(3, "O título deve ter no mínimo 3 caracteres")
    .max(100, "O título deve ter no máximo 100 caracteres"),
  done: z.boolean().optional(),
});

export type Todo = z.infer<typeof todoSchema>;

src/routes/todos.ts
import { Router } from "express";
import { prisma } from "../lib/prisma";
import { todoSchema } from "../schemas/todoSchema";

const router = Router();

// ✅ GET /todos — listar todas as tarefas
router.get("/", async (_, res) => {
  const todos = await prisma.todo.findMany({
    orderBy: { id: "asc" },
  });
  res.json(todos);
});

// ✅ POST /todos — criar nova tarefa
router.post("/", async (req, res) => {
  const parsed = todoSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  const todo = await prisma.todo.create({ data: parsed.data });
  res.status(201).json(todo);
});

// ✅ PUT /todos/:id — atualizar tarefa
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const parsed = todoSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json(parsed.error.format());
  }

  const todo = await prisma.todo.update({
    where: { id },
    data: parsed.data,
  });

  res.json(todo);
});

// ✅ DELETE /todos/:id — excluir tarefa
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await prisma.todo.delete({ where: { id } });
  res.status(204).send();
});

export default router;

src/index.ts
import express from "express";
import dotenv from "dotenv";
import todosRoutes from "./routes/todos";

dotenv.config();

const app = express();
app.use(express.json());

app.get("/", (_, res) => {
  res.send("✅ API To-Do com Prisma e Supabase rodando!");
});

app.use("/todos", todosRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`🚀 Servidor rodando em http://localhost:${port}`));

📜 9. Scripts no package.json
"scripts": {
  "dev": "tsx watch src/index.ts",
  "build": "tsup src/index.ts --format esm,cjs",
  "start": "node dist/index.js",
  "prisma": "prisma"
}

▶️ 10. Executando o projeto
npm run dev


Servidor disponível em:
👉 http://localhost:3000

🧠 11. Endpoints
Método	Rota	Descrição	Validação com Zod
GET	/todos	Lista todas as tarefas	—
POST	/todos	Cria uma nova tarefa	title obrigatório
PUT	/todos/:id	Atualiza uma tarefa	Campos opcionais
DELETE	/todos/:id	Exclui uma tarefa	—
📦 12. Exemplos com cURL
Criar tarefa
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Estudar Prisma"}'

Listar tarefas
curl http://localhost:3000/todos

Atualizar tarefa
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"done": true}'

Excluir tarefa
curl -X DELETE http://localhost:3000/todos/1

🧾 13. Conceitos aplicados

✅ Prisma ORM para abstrair SQL e tipar queries
✅ Zod para validação antes do acesso ao banco
✅ Supabase (Postgres) como banco de dados remoto
✅ TypeScript para segurança de tipos
✅ Express para endpoints REST

🚀 14. Próximos passos (evoluções sugeridas)

 Adicionar autenticação (Supabase Auth ou JWT)

 Criar campo de status (PENDING, DONE, IN_PROGRESS)

 Adicionar filtros e paginação (/todos?done=false)

 Implementar testes automatizados

 Criar frontend React consumindo essa API