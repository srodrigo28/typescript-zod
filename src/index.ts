const { z } = require("zod");

const nomeUser = z.string().min(5).max(25);

try {
    //testando o validador
    nomeUser.parse("João");
    console.log("Nome válido!");
} catch (error) {
    if (error instanceof z.ZodError) {
        console.error("Erro de validação:");
    }
}