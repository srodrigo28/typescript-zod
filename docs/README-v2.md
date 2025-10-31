🧩 Zod + TypeScript

Validação de dados de forma simples, segura e tipada usando Zod e TypeScript.

🚀 Iniciando o projeto

1️⃣ Inicialize o projeto Node:

npm init -y


2️⃣ Instale as dependências de desenvolvimento:

npm i -D typescript tsx tsup @types/node


3️⃣ (Opcional, se quiser usar ts-node):

npm install --save-dev ts-node typescript @types/node


4️⃣ Inicialize o TypeScript:

npx tsc --init


5️⃣ Instale o Zod:

npm i zod

⚙️ Configuração do package.json

Edite o package.json e adicione os scripts abaixo:

"scripts": {
  "dev": "tsx watch src/index.ts",
  "build": "tsup src/index.ts",
  "test": "echo \"Error: no test specified\" && exit 1"
}

▶️ Rodar o projeto
npm run dev

🧠 Rotina e Exercícios com Zod
🧩 Atividade 1 — Validação de String (Nome de Usuário)

Crie um schema para validar um nome de usuário.

Regras:

Deve ser uma string

Deve ter no mínimo 5 caracteres

Deve ter no máximo 25 caracteres

💡 Dica: Use z.string() como ponto de partida.

🔢 Atividade 2 — Validação de Number (Idade)

Crie um schema para validar a idade de um usuário.

Regras:

Deve ser um número

Deve ser maior ou igual a 18

Deve ser menor ou igual a 99

💡 Dica: Use z.number().min(18).max(99)

✅ Atividade 3 — Validação de Boolean (Termos de Uso)

Crie um schema para validar se o usuário aceitou os termos.

Regras:

Deve ser um booleano

Deve ser true (usuário deve aceitar os termos)

💡 Dica: Use z.boolean().refine(value => value === true, "Os termos devem ser aceitos")

📧 Atividade 4 — Validação de Email

Crie um schema para validar o email do usuário.

Regras:

Deve ser uma string

Deve estar em formato de e-mail válido

💡 Dica: Use z.string().email()

🔐 Atividade 5 — Validação de Senha

Crie um schema para validar uma senha segura.

Regras:

Deve ter no mínimo 8 caracteres

Deve conter pelo menos uma letra maiúscula

Deve conter pelo menos um número

💡 Dica: Use .regex() com expressões regulares para validar padrões.

🧱 Atividade 6 — Schema de Objeto (Usuário Completo)

Crie um schema que combine os campos anteriores em um objeto de usuário.

Campos:

nome: string (atividade 1)

idade: number (atividade 2)

email: string (atividade 4)

senha: string (atividade 5)

aceitouTermos: boolean (atividade 3)

💡 Dica: Use z.object({ ... }) e combine os schemas anteriores.

📚 Referência

🎥 Vídeo de referência no YouTube