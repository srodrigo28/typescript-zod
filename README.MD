#### Zod Typescript

#### Iniciando o projeto
* primeiro comando dentro da nossa pasta

```
npm init -y
```

```
npm i -D typescript tsx tsup @types/node
```

npm install --save-dev ts-node typescript @types/node

```
npx tsc --init
```

```
npm i zod
```
* package.json
```
"scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "tsx watch src/index.ts",
    "build": "tsup src/index.ts"
  },
```
* rodar o projeto
```
npm run dev
```

#### Rotina e exercicios

##### 1.: Atividade

Criar um schema simples para validar nome de usuário string

- Deve ser uma string
- Deve ter mínimo 5 caracteres
- Deve ter no máximo 25 caracteres

( Dica: Use z.string() como ponto de partida )

##### 2.: Atividade

##### 3.: Atividade

##### 4.: Atividade

##### 5.: Atividade

##### 6.: Atividade

#### Ref.:
```
https://www.youtube.com/watch?v=z53CWrFP9GY&t=56s
```